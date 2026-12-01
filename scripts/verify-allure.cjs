const fs = require('node:fs');
const path = require('node:path');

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

if (!fs.existsSync(reportPath)) {
  throw new Error(
    'Playwright JSON report not found. Run npm run test:allure first.'
  );
}

if (!fs.existsSync(allureResultsPath)) {
  throw new Error(
    'Allure results directory not found.'
  );
}

const report = JSON.parse(
  fs.readFileSync(reportPath, 'utf8')
);

const executions = [];

function collectExecutions(suites) {
  for (const suite of suites ?? []) {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests ?? []) {
        const attempts = test.results ?? [];

        const finalResult =
          attempts[attempts.length - 1];

        executions.push({
          title: spec.title,
          project: test.projectName,
          expectedStatus: test.expectedStatus,
          actualStatus: finalResult?.status ?? 'unknown',
          outcome: test.status,
          attempts: attempts.length,
        });
      }
    }

    collectExecutions(suite.suites);
  }
}

collectExecutions(report.suites);

const normalPasses = executions.filter(
  execution =>
    execution.expectedStatus === 'passed' &&
    execution.actualStatus === 'passed' &&
    execution.outcome === 'expected'
);

const expectedFailures = executions.filter(
  execution =>
    execution.expectedStatus === 'failed' &&
    execution.actualStatus === 'failed' &&
    execution.outcome === 'expected'
);

const otherOutcomes = executions.filter(
  execution =>
    !normalPasses.includes(execution) &&
    !expectedFailures.includes(execution)
);

const scenarioIds = new Set(
  executions
    .map(execution =>
      execution.title.match(
        /\b(?:AUTH|INV|PD|CART|CI|CO|MENU|DEF)-\d{3}\b/
      )?.[0]
    )
    .filter(Boolean)
);

const resultFiles = fs
  .readdirSync(allureResultsPath)
  .filter(file => file.endsWith('-result.json'));

const allureResults = resultFiles.map(file =>
  JSON.parse(
    fs.readFileSync(
      path.join(allureResultsPath, file),
      'utf8'
    )
  )
);

function getLabel(result, name) {
  return result.labels?.find(
    label => label.name === name
  )?.value;
}

const metadataResults = allureResults.filter(
  result =>
    getLabel(result, 'feature') &&
    getLabel(result, 'severity') &&
    getLabel(result, 'browserProject')
);

const knownDefectResults = allureResults.filter(
  result =>
    getLabel(result, 'bugId') === 'BUG-001' ||
    getLabel(result, 'bugId') === 'BUG-002'
);

const defectExecutionKeys = new Set(
  expectedFailures.map(execution => {
    const scenarioId =
      execution.title.match(/DEF-\d{3}/)?.[0];

    return `${scenarioId}:${execution.project}`;
  })
);

const requiredDefectKeys = [
  'DEF-001:chromium',
  'DEF-001:firefox',
  'DEF-001:webkit',
  'DEF-002:chromium',
  'DEF-002:firefox',
  'DEF-002:webkit',
];

console.log('\n=== Phase 9 Reporting Verification ===\n');

console.table({
  'Unique business scenarios': scenarioIds.size,
  'Total test executions': executions.length,
  'Normal passes including setup': normalPasses.length,
  'Expected defect failures': expectedFailures.length,
  'Other outcomes': otherOutcomes.length,
  'Allure result files': allureResults.length,
  'Results with reporting metadata': metadataResults.length,
  'Known defect results': knownDefectResults.length,
});

console.log('\nExpected defect executions:\n');

console.table(
  expectedFailures.map(execution => ({
    scenario: execution.title.match(/DEF-\d{3}/)?.[0],
    project: execution.project,
    expected: execution.expectedStatus,
    actual: execution.actualStatus,
    outcome: execution.outcome,
  }))
);

if (otherOutcomes.length > 0) {
  console.log('\nUnexpected or unclassified outcomes:\n');
  console.table(otherOutcomes);
}

const checks = [
  {
    name: '45 unique business scenarios',
    passed: scenarioIds.size === 45,
  },
  {
    name: '136 total executions',
    passed: executions.length === 136,
  },
  {
    name: '130 normal passes',
    passed: normalPasses.length === 130,
  },
  {
    name: '6 expected failures',
    passed: expectedFailures.length === 6,
  },
  {
    name: 'No other outcomes',
    passed: otherOutcomes.length === 0,
  },
  {
    name: 'Both defects verified across three browsers',
    passed: requiredDefectKeys.every(
      key => defectExecutionKeys.has(key)
    ),
  },
  {
    name: '136 Allure result files',
    passed: allureResults.length === 136,
  },
  {
    name: 'Reporting metadata on all results',
    passed: metadataResults.length === 136,
  },
  {
    name: 'Six labeled defect results',
    passed: knownDefectResults.length === 6,
  },
];

console.log('\nAcceptance checks:\n');

for (const check of checks) {
  console.log(
    `${check.passed ? 'PASS' : 'FAIL'} - ${check.name}`
  );
}

if (checks.some(check => !check.passed)) {
  console.error(
    '\nPhase 9 reporting verification failed.'
  );

  process.exitCode = 1;
} else {
  console.log(
    '\nAll Phase 9 reporting acceptance checks passed.'
  );
}
