const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');

const sourcePath = path.join(
  root,
  'test-results',
  'run-summary.json'
);

const resultsDir = path.join(
  root,
  'test-results',
  'public-allure-results'
);

const reportDir = path.join(
  root,
  'test-results',
  'public-allure-report'
);

const pagesDir = path.join(
  root,
  'test-results',
  'pages-site'
);

const historyPath = path.join(
  root,
  'test-results',
  'public-allure-history.jsonl'
);

const scenarioGroups = {
  AUTH: {
    feature: 'Authentication',
    scenarios: [
      'Valid login',
      'Locked-out user login',
      'Incorrect password',
      'Empty username',
      'Empty password',
      'Successful logout',
      'Unauthorized inventory access',
      'Authentication error dismissal',
    ],
  },

  INV: {
    feature: 'Inventory and Sorting',
    scenarios: [
      'Inventory product count',
      'Product names and prices',
      'Product images',
      'Name ascending sorting',
      'Name descending sorting',
      'Price ascending sorting',
      'Price descending sorting',
    ],
  },

  PD: {
    feature: 'Product Details',
    scenarios: [
      'Product name navigation',
      'Product image navigation',
      'Product details validation',
      'Back to inventory navigation',
      'Product details add and remove',
    ],
  },

  CART: {
    feature: 'Shopping Cart',
    scenarios: [
      'Add a single product',
      'Add multiple products',
      'Validate cart product information',
      'Remove a selected product',
      'Remove all products',
      'Cart persistence and continue shopping',
    ],
  },

  CI: {
    feature: 'Checkout Information',
    scenarios: [
      'Valid customer information',
      'Empty checkout form',
      'Missing first name',
      'Missing last name',
      'Missing postal code',
      'Cancel checkout information',
    ],
  },

  CO: {
    feature: 'Checkout Overview and Completion',
    scenarios: [
      'Order product information',
      'Payment and shipping information',
      'Order subtotal calculation',
      'Tax and total calculation',
      'Cancel checkout overview',
      'Complete purchase successfully',
    ],
  },

  MENU: {
    feature: 'Menu and Navigation',
    scenarios: [
      'Menu options and interactions',
      'All Items navigation',
      'About link validation',
      'Reset application state',
      'Logout and protected page access',
    ],
  },

  DEF: {
    feature: 'Known Defect Detection',
    scenarios: [
      'Incorrect inventory product images',
      'Bolt T-Shirt add-to-cart failure',
    ],
  },
};

const browsers = [
  'chromium',
  'firefox',
  'webkit',
];

const knownDefects = {
  'DEF-001': 'BUG-001',
  'DEF-002': 'BUG-002',
};

const blockerScenarios = new Set([
  'AUTH-001',
  'CO-006',
]);

const normalScenarios = new Set([
  'AUTH-008',
  'INV-003',
  'MENU-001',
  'MENU-003',
]);

function createHash(value) {
  return crypto
    .createHash('sha256')
    .update(value)
    .digest('hex');
}

function createExpectedExecutions() {
  const expected = new Map();

  for (const [prefix, group] of Object.entries(
    scenarioGroups
  )) {
    group.scenarios.forEach((title, index) => {
      const scenarioId =
        `${prefix}-${String(index + 1).padStart(3, '0')}`;

      for (const browser of browsers) {
        const project =
          prefix === 'AUTH' || prefix === 'DEF'
            ? browser
            : `${browser}-authenticated`;

        expected.set(`${scenarioId}:${project}`, {
          scenarioId,
          project,
          title,
          feature: group.feature,
          bugId: knownDefects[scenarioId] || null,
        });
      }
    });
  }

  expected.set('SETUP:setup', {
    scenarioId: 'SETUP',
    project: 'setup',
    title: 'Authentication Storage State',
    feature: 'Framework Setup',
    bugId: null,
  });

  return expected;
}

function getSeverity(scenarioId) {
  if (blockerScenarios.has(scenarioId)) {
    return 'blocker';
  }

  if (normalScenarios.has(scenarioId)) {
    return 'normal';
  }

  return 'critical';
}

function collectTests(suites, collected = []) {
  for (const suite of suites || []) {
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        collected.push({
          title: spec.title,
          test,
        });
      }
    }

    collectTests(suite.suites, collected);
  }

  return collected;
}

function getScenarioId(title, project) {
  if (project === 'setup') {
    return 'SETUP';
  }

  const match = String(title).match(
    /\b(?:AUTH|INV|PD|CART|CI|CO|MENU|DEF)-\d{3}\b/
  );

  if (!match) {
    throw new Error(
      'Unrecognized scenario identifier.'
    );
  }

  return match[0];
}

function validateExecution(test, result, metadata) {
  if (test.status !== 'expected') {
    throw new Error(
      `Unexpected execution outcome: ${metadata.scenarioId}`
    );
  }

  const expectedStatus = metadata.bugId
    ? 'failed'
    : 'passed';

  if (
    test.expectedStatus !== expectedStatus ||
    result.status !== expectedStatus
  ) {
    throw new Error(
      `Invalid final status: ${metadata.scenarioId}`
    );
  }

  if (
    !Number.isFinite(result.duration) ||
    result.duration < 0
  ) {
    throw new Error(
      'Invalid execution duration.'
    );
  }

  const start = Date.parse(result.startTime);

  if (!Number.isFinite(start)) {
    throw new Error(
      'Invalid execution start time.'
    );
  }

  return start;
}

function createPublicResult(metadata, result, start) {
  const identity =
    `${metadata.scenarioId}:${metadata.project}`;

  const stableId = createHash(identity);

  const labels = [
    {
      name: 'epic',
      value: 'SauceDemo E-commerce',
    },
    {
      name: 'feature',
      value: metadata.feature,
    },
    {
      name: 'story',
      value: metadata.title,
    },
    {
      name: 'scenarioId',
      value: metadata.scenarioId,
    },
    {
      name: 'browserProject',
      value: metadata.project,
    },
    {
      name: 'severity',
      value: getSeverity(metadata.scenarioId),
    },
    {
      name: 'layer',
      value: 'UI',
    },
    {
      name: 'framework',
      value: 'Playwright',
    },
    {
      name: 'language',
      value: 'TypeScript',
    },
  ];

  if (metadata.bugId) {
    labels.push(
      {
        name: 'tag',
        value: 'known-defect',
      },
      {
        name: 'bugId',
        value: metadata.bugId,
      }
    );
  }

  const defectSuffix = metadata.bugId
    ? ` [Expected failure: ${metadata.bugId}]`
    : '';

  return {
    uuid: crypto.randomUUID(),

    historyId: stableId,

    testCaseId: stableId,

    name:
      `${metadata.scenarioId} | ${metadata.title}` +
      ` | ${metadata.project}${defectSuffix}`,

    fullName: identity,

    status: result.status,

    statusDetails: metadata.bugId
      ? {
          known: true,
          message: `Expected failure: ${metadata.bugId}`,
        }
      : {},

    stage: 'finished',

    description: metadata.bugId
      ? 'Confirmed application defect. This is not a normal functional pass.'
      : 'Automated SauceDemo scenario.',

    start,

    stop: start + result.duration,

    labels,

    links: [],

    parameters: [],

    steps: [],

    attachments: [],
  };
}

function generateSanitizedResults() {
  if (!fs.existsSync(sourcePath)) {
    throw new Error(
      'Playwright JSON execution report was not found.'
    );
  }

  const report = JSON.parse(
    fs.readFileSync(sourcePath, 'utf8')
  );

  if ((report.errors || []).length > 0) {
    throw new Error(
      'The Playwright report contains global errors.'
    );
  }

  const expected = createExpectedExecutions();

  const collected = collectTests(report.suites);

  const publicResults = [];

  const seen = new Set();

  let normalPasses = 0;
  let expectedFailures = 0;

  for (const entry of collected) {
    const project = entry.test.projectName;

    const scenarioId = getScenarioId(
      entry.title,
      project
    );

    const identity = `${scenarioId}:${project}`;

    const metadata = expected.get(identity);

    if (!metadata || seen.has(identity)) {
      throw new Error(
        'Unexpected or duplicate execution identity.'
      );
    }

    const attempts = entry.test.results || [];

    if (attempts.length === 0) {
      throw new Error(
        'Missing execution result.'
      );
    }

    const result = attempts[attempts.length - 1];

    const start = validateExecution(
      entry.test,
      result,
      metadata
    );

    publicResults.push(
      createPublicResult(metadata, result, start)
    );

    seen.add(identity);

    if (metadata.bugId) {
      expectedFailures++;
    } else {
      normalPasses++;
    }
  }

  if (
    seen.size !== expected.size ||
    publicResults.length !== 136 ||
    normalPasses !== 130 ||
    expectedFailures !== 6
  ) {
    throw new Error(
      'Public report acceptance criteria were not satisfied.'
    );
  }

  fs.rmSync(resultsDir, {
    recursive: true,
    force: true,
  });

  fs.mkdirSync(resultsDir, {
    recursive: true,
  });

  for (const result of publicResults) {
    fs.writeFileSync(
      path.join(
        resultsDir,
        `${result.uuid}-result.json`
      ),
      JSON.stringify(result, null, 2),
      'utf8'
    );
  }

  fs.writeFileSync(
    path.join(resultsDir, 'environment.properties'),
    [
      'Application=SauceDemo',
      'Framework=Playwright',
      'Language=TypeScript',
      'Report.Type=Public sanitized report',
      'Expected.Defect.Failures=6',
    ].join('\n'),
    'utf8'
  );

  console.log(
    `Public result files: ${publicResults.length}`
  );

  console.log(
    `Normal passes: ${normalPasses}`
  );

  console.log(
    `Expected defect failures: ${expectedFailures}`
  );

  console.log('Unexpected outcomes: 0');
  console.log('Raw attachments copied: 0');
  console.log('Raw credentials copied: 0');
}

function generateAllureReport() {
  fs.rmSync(reportDir, {
    recursive: true,
    force: true,
  });

  const packageDir = path.join(
    root,
    'node_modules',
    'allure'
  );

  const manifest = JSON.parse(
    fs.readFileSync(
      path.join(packageDir, 'package.json'),
      'utf8'
    )
  );

  const binary =
    typeof manifest.bin === 'string'
      ? manifest.bin
      : manifest.bin?.allure;

  if (!binary) {
    throw new Error(
      'Allure CLI binary was not found.'
    );
  }

  // Restrict environment variables available
  // to the public report generator.
  const cleanEnvironment = {};

  const allowedEnvironmentKeys = new Set([
    'PATH',
    'PATHEXT',
    'SYSTEMROOT',
    'WINDIR',
    'HOME',
    'USERPROFILE',
    'TEMP',
    'TMP',
    'TMPDIR',
  ]);

  for (const [key, value] of Object.entries(
    process.env
  )) {
    if (
      allowedEnvironmentKeys.has(
        key.toUpperCase()
      )
    ) {
      cleanEnvironment[key] = value;
    }
  }

  const execution = spawnSync(
    process.execPath,
    [
      path.resolve(packageDir, binary),
      'generate',
      '--config',
      './allure.public.config.mjs',
      './test-results/public-allure-results',
    ],
    {
      cwd: root,
      env: cleanEnvironment,
      stdio: 'inherit',
    }
  );

  if (
    execution.error ||
    execution.status !== 0
  ) {
    throw new Error(
      'Public Allure generation failed.'
    );
  }

  if (!fs.existsSync(historyPath)) {
    throw new Error(
      'Public history was not generated.'
    );
  }
}

function preparePagesSite() {
  const candidates = [
    path.join(reportDir, 'awesome', 'index.html'),
    path.join(reportDir, 'index.html'),
  ];

  const reportFile = candidates.find(
    candidate => fs.existsSync(candidate)
  );

  if (!reportFile) {
    throw new Error(
      'Generated Allure HTML was not found.'
    );
  }

  fs.rmSync(pagesDir, {
    recursive: true,
    force: true,
  });

  fs.mkdirSync(pagesDir, {
    recursive: true,
  });

  fs.copyFileSync(
    reportFile,
    path.join(pagesDir, 'index.html')
  );

  fs.writeFileSync(
    path.join(pagesDir, '.nojekyll'),
    '',
    'utf8'
  );

  const historyEntries = fs
    .readFileSync(historyPath, 'utf8')
    .split(/\r?\n/)
    .filter(line => line.trim().length > 0);

  for (const entry of historyEntries) {
    JSON.parse(entry);
  }

  if (historyEntries.length === 0) {
    throw new Error(
      'Public history is empty.'
    );
  }

  console.log(
    `Public history entries: ${historyEntries.length}`
  );

  console.log('Public Pages files prepared: 2');
  console.log('Public report preparation: PASSED');
}

try {
  generateSanitizedResults();
  generateAllureReport();
  preparePagesSite();
} catch (error) {
  console.error(
    `Public report failed: ${error.message}`
  );

  process.exitCode = 1;
}

