const fs = require('node:fs');
const path = require('node:path');

// ======================================================
// FILE PATHS
// ======================================================

const projectRoot = path.resolve(__dirname, '..');

const reportPath = path.join(
  projectRoot,
  'test-results',
  'run-summary.json'
);

const allureResultsPath = path.join(
  projectRoot,
  'allure-results'
);

const summaryPath = process.env.GITHUB_STEP_SUMMARY;

// ======================================================
// EXPECTED FRAMEWORK BASELINE
// ======================================================

const scenarioCounts = {
  AUTH: 8,
  INV: 7,
  PD: 5,
  CART: 6,
  CI: 6,
  CO: 6,
  MENU: 5,
  DEF: 2,
};

const browsers = [
  'chromium',
  'firefox',
  'webkit',
];

const expectedDefects = {
  'DEF-001': 'BUG-001',
  'DEF-002': 'BUG-002',
};

const scenarioPattern =
  /\b(?:AUTH|INV|PD|CART|CI|CO|MENU|DEF)-\d{3}\b/;

const expectedExecutions = new Set([
  'SETUP:setup',
]);

const expectedScenarioIds = new Set();

// Build the exact expected scenario and browser combinations.
for (const [prefix, count] of Object.entries(scenarioCounts)) {
  for (let index = 1; index <= count; index++) {
    const scenarioId =
      `${prefix}-${String(index).padStart(3, '0')}`;

    expectedScenarioIds.add(scenarioId);

    for (const browser of browsers) {
      const projectName =
        prefix === 'AUTH' || prefix === 'DEF'
          ? browser
          : `${browser}-authenticated`;

      expectedExecutions.add(
        `${scenarioId}:${projectName}`
      );
    }
  }
}

// ======================================================
// SUMMARY HELPERS
// ======================================================

function publishSummary(lines) {
  const markdown = lines.join('\n') + '\n';

  console.log(markdown);

  if (summaryPath) {
    fs.appendFileSync(
      summaryPath,
      markdown + '\n',
      'utf8'
    );
  }
}

function getLabel(result, name) {
  return result.labels?.find(
    label => label.name === name
  )?.value;
}

// ======================================================
// PLAYWRIGHT RESULT COLLECTION
// ======================================================

function collectExecutions(suites, executions) {
  for (const suite of suites ?? []) {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests ?? []) {
        const results = test.results ?? [];

        const finalResult =
          results[results.length - 1];

        const scenarioId =
          test.projectName === 'setup'
            ? 'SETUP'
            : spec.title.match(scenarioPattern)?.[0]
              ?? 'UNKNOWN';

        executions.push({
          scenarioId,
          title: spec.title,
          project: test.projectName,
          expectedStatus: test.expectedStatus,
          actualStatus:
            finalResult?.status ?? 'not-executed',
          outcome: test.status,
          attempts: results.length,
        });
      }
    }

    collectExecutions(
      suite.suites,
      executions
    );
  }
}

// ======================================================
// CI RESULT VERIFICATION
// ======================================================

function verify() {
  if (!fs.existsSync(reportPath)) {
    throw new Error(
      'Playwright JSON execution report was not found.'
    );
  }

  if (!fs.existsSync(allureResultsPath)) {
    throw new Error(
      'Allure results directory was not found.'
    );
  }

  const report = JSON.parse(
    fs.readFileSync(reportPath, 'utf8')
  );

  const executions = [];

  collectExecutions(
    report.suites,
    executions
  );

  const errors = [];

  const actualKeys = new Set();

  const actualScenarioIds = new Set();

  const normalPasses = [];
  const expectedFailures = [];
  const otherOutcomes = [];
  const flakyTests = [];

  // ======================================================
  // VERIFY PLAYWRIGHT EXECUTIONS
  // ======================================================

  for (const execution of executions) {
    const key =
      `${execution.scenarioId}:${execution.project}`;

    if (actualKeys.has(key)) {
      errors.push(
        `Duplicate test execution: ${key}`
      );
    }

    actualKeys.add(key);

    if (execution.scenarioId !== 'SETUP') {
      actualScenarioIds.add(
        execution.scenarioId
      );
    }

    if (!expectedExecutions.has(key)) {
      errors.push(
        `Unexpected test or project: ${key}`
      );
    }

    const knownDefect = Boolean(
      expectedDefects[execution.scenarioId]
    );

    const normalPass =
      !knownDefect &&
      execution.expectedStatus === 'passed' &&
      execution.actualStatus === 'passed' &&
      execution.outcome === 'expected';

    const expectedFailure =
      knownDefect &&
      execution.expectedStatus === 'failed' &&
      execution.actualStatus === 'failed' &&
      execution.outcome === 'expected';

    if (normalPass) {
      normalPasses.push(execution);
    } else if (expectedFailure) {
      expectedFailures.push(execution);
    } else {
      otherOutcomes.push(execution);

      errors.push(
        `${key}: expected=${execution.expectedStatus}, ` +
        `actual=${execution.actualStatus}, ` +
        `outcome=${execution.outcome}`
      );
    }

    if (execution.outcome === 'flaky') {
      flakyTests.push(execution);
    }
  }

  for (const key of expectedExecutions) {
    if (!actualKeys.has(key)) {
      errors.push(
        `Missing test execution: ${key}`
      );
    }
  }

  for (const scenarioId of expectedScenarioIds) {
    if (!actualScenarioIds.has(scenarioId)) {
      errors.push(
        `Missing business scenario: ${scenarioId}`
      );
    }
  }

  // ======================================================
  // VERIFY ALLURE RAW RESULTS
  // ======================================================

  const resultFiles = fs
    .readdirSync(allureResultsPath)
    .filter(
      file => file.endsWith('-result.json')
    );

  const allureResults = resultFiles.map(file =>
    JSON.parse(
      fs.readFileSync(
        path.join(allureResultsPath, file),
        'utf8'
      )
    )
  );

  const allureKeys = new Set();

  let metadataComplete = 0;

  let defectResultCount = 0;

  for (const result of allureResults) {
    const project = getLabel(
      result,
      'browserProject'
    );

    const scenarioId =
      project === 'setup'
        ? 'SETUP'
        : getLabel(result, 'scenarioId');

    const feature = getLabel(
      result,
      'feature'
    );

    const severity = getLabel(
      result,
      'severity'
    );

    const bugId = getLabel(
      result,
      'bugId'
    );

    if (
      project &&
      scenarioId &&
      feature &&
      severity
    ) {
      metadataComplete++;
    } else {
      errors.push(
        `Missing Allure metadata: ${result.name}`
      );

      continue;
    }

    const key =
      `${scenarioId}:${project}`;

    allureKeys.add(key);

    if (!expectedExecutions.has(key)) {
      errors.push(
        `Unexpected Allure execution: ${key}`
      );
    }

    if (expectedDefects[scenarioId]) {
      defectResultCount++;

      if (
        bugId !== expectedDefects[scenarioId]
      ) {
        errors.push(
          `Incorrect defect label for ${key}`
        );
      }
    } else if (bugId) {
      errors.push(
        `Unexpected defect label for ${key}`
      );
    }
  }

  for (const key of expectedExecutions) {
    if (!allureKeys.has(key)) {
      errors.push(
        `Missing Allure result: ${key}`
      );
    }
  }

  // ======================================================
  // RETRY-AWARE METRICS
  // ======================================================

  const totalAttempts = executions.reduce(
    (total, execution) =>
      total + execution.attempts,
    0
  );

  const retriedTests = executions.filter(
    execution => execution.attempts > 1
  );

  // ======================================================
  // QUALITY GATES
  // ======================================================

  const checks = [
    {
      name: '45 unique business scenarios',
      passed: actualScenarioIds.size === 45,
    },
    {
      name: '136 unique configured executions',
      passed:
        executions.length === 136 &&
        actualKeys.size === 136,
    },
    {
      name: '130 normal passes including setup',
      passed: normalPasses.length === 130,
    },
    {
      name: '6 expected defect failures',
      passed: expectedFailures.length === 6,
    },
    {
      name: 'Zero unexpected outcomes',
      passed: otherOutcomes.length === 0,
    },
    {
      name: 'Zero flaky tests',
      passed: flakyTests.length === 0,
    },
    {
      name: 'All 136 execution identities represented in Allure',
      passed:
        allureKeys.size === 136 &&
        allureResults.length >= 136,
    },
    {
      name: 'Reporting metadata on every Allure result',
      passed:
        allureResults.length > 0 &&
        metadataComplete === allureResults.length,
    },
    {
      name: 'Correct known-defect labels',
      passed: defectResultCount >= 6,
    },
    {
      name: 'No execution or metadata inconsistencies',
      passed: errors.length === 0,
    },
    {
      name: 'No global Playwright errors',
      passed: (report.errors ?? []).length === 0,
    },
  ];

  const passed = checks.every(
    check => check.passed
  );

  // ======================================================
  // GITHUB ACTIONS JOB SUMMARY
  // ======================================================

  const summary = [
    '# SauceDemo CI Execution Summary',
    '',
    `**Quality Gate: ${passed ? 'PASSED' : 'FAILED'}**`,
    '',
    '| Metric | Result |',
    '|---|---:|',
    `| Unique business scenarios | ${actualScenarioIds.size} |`,
    `| Configured test executions | ${executions.length} |`,
    `| Total execution attempts | ${totalAttempts} |`,
    `| Normal passes including setup | ${normalPasses.length} |`,
    `| Expected defect failures | ${expectedFailures.length} |`,
    `| Unexpected or unclassified outcomes | ${otherOutcomes.length} |`,
    `| Retried tests | ${retriedTests.length} |`,
    `| Flaky tests | ${flakyTests.length} |`,
    `| Allure raw result files | ${allureResults.length} |`,
    `| Unique Allure execution identities | ${allureKeys.size} |`,
    `| Results with complete metadata | ${metadataComplete} |`,
    '',
    '## Known Defect Executions',
    '',
    '| Test | Bug | Browser | Actual status |',
    '|---|---|---|---|',
  ];

  for (const execution of expectedFailures) {
    summary.push(
      `| ${execution.scenarioId} | ` +
      `${expectedDefects[execution.scenarioId]} | ` +
      `${execution.project} | Expected failure |`
    );
  }

  summary.push(
    '',
    'Known defects are not normal application passes.',
    '',
    '## Acceptance Checks',
    ''
  );

  for (const check of checks) {
    summary.push(
      `- ${check.passed ? 'PASS' : 'FAIL'}: ${check.name}`
    );
  }

  if (errors.length > 0) {
    summary.push(
      '',
      '## Verification Issues',
      ''
    );

    for (const error of errors) {
      summary.push(`- ${error}`);
    }
  }

  publishSummary(summary);

  if (!passed) {
    process.exitCode = 1;
  }
}

// ======================================================
// EXECUTION ENTRY POINT
// ======================================================

try {
  verify();
} catch (error) {
  publishSummary([
    '# SauceDemo CI Execution Summary',
    '',
    '**Quality Gate: FAILED**',
    '',
    `Verification error: ${error.message}`,
  ]);

  process.exitCode = 1;
}
