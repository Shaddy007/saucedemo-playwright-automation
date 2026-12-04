const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');

const imageName =
  'saucedemo-playwright-automation:local';

const artifactRoot = path.join(
  root,
  'test-results',
  'docker-evidence'
);

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: 'inherit',
    ...options,
  });

  if (result.error) {
    throw result.error;
  }

  return result;
}

function requireSuccess(command, args, options = {}) {
  const result = run(command, args, options);

  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(' ')} failed.`
    );
  }

  return result;
}

function captureDocker(args) {
  const result = requireSuccess(
    'docker',
    args,
    {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'inherit'],
    }
  );

  return result.stdout.trim();
}

function verifyDockerEnvironment() {
  requireSuccess('docker', ['--version']);

  const operatingSystem = captureDocker([
    'info',
    '--format',
    '{{.OSType}}',
  ]);

  if (operatingSystem !== 'linux') {
    throw new Error(
      'Docker must be configured to run Linux containers.'
    );
  }

  console.log('Docker environment: VERIFIED');
}

function getPlaywrightVersion() {
  const lockFile = path.join(
    root,
    'package-lock.json'
  );

  const lock = JSON.parse(
    fs.readFileSync(lockFile, 'utf8')
  );

  const requiredPackages = [
    '@playwright/test',
    'playwright',
    'playwright-core',
  ];

  const versions = requiredPackages.map(name => {
    const version =
      lock.packages?.[`node_modules/${name}`]?.version;

    if (!version) {
      throw new Error(
        `Missing locked package version: ${name}`
      );
    }

    return version;
  });

  if (new Set(versions).size !== 1) {
    throw new Error(
      'Playwright package versions do not match.'
    );
  }

  const version = versions[0];

  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(
      `Unsupported Playwright image version: ${version}`
    );
  }

  return version;
}

function buildImage() {
  verifyDockerEnvironment();

  const playwrightVersion =
    getPlaywrightVersion();

  console.log('\n=== Docker Image Build ===');

  console.log(
    `Locked Playwright version: ${playwrightVersion}`
  );

  console.log(
    'Base image: ' +
    `mcr.microsoft.com/playwright:v${playwrightVersion}-noble`
  );

  requireSuccess('docker', [
    'build',
    '--build-arg',
    `PLAYWRIGHT_VERSION=${playwrightVersion}`,
    '--tag',
    imageName,
    '.',
  ]);

  console.log('\nDocker image build: PASSED');
  console.log(`Image: ${imageName}`);
}

function createRunId() {
  return (
    new Date()
      .toISOString()
      .replace(/[:.]/g, '-') +
    `-${process.pid}`
  );
}

function executeContainerPipeline() {
  if (process.platform !== 'linux') {
    throw new Error(
      'The execute command must run inside the Linux container.'
    );
  }

  console.log(
    '\n=== Container Execution Environment ==='
  );

  console.log(`Node.js: ${process.version}`);
  console.log(`Platform: ${process.platform}`);
  console.log(`Architecture: ${process.arch}`);
  console.log(`CI: ${process.env.CI}`);
  console.log(
    `Playwright: ${getPlaywrightVersion()}`
  );

  requireSuccess('npm', ['--version']);

  requireSuccess('npm', [
    'run',
    'typecheck',
  ]);

  requireSuccess('npm', [
    'run',
    'test:list',
  ]);

  let exitCode = 0;

  function executeStage(title, args) {
    console.log(`\n=== ${title} ===`);

    const result = run('npm', args);

    if (result.status !== 0) {
      console.error(`${title}: FAILED`);
      exitCode = 1;
      return false;
    }

    console.log(`${title}: PASSED`);

    return true;
  }

  executeStage(
    'Cross-Browser Regression',
    ['run', 'test:allure']
  );

  executeStage(
    'CI Quality Gate',
    ['run', 'ci:verify']
  );

  const allureResultsDir = path.join(
    root,
    'allure-results'
  );

  const resultFiles = fs.existsSync(
    allureResultsDir
  )
    ? fs.readdirSync(allureResultsDir).filter(
        file => file.endsWith('-result.json')
      )
    : [];

  if (resultFiles.length > 0) {
    executeStage(
      'Private Allure Report Generation',
      ['run', 'allure:generate']
    );
  } else {
    console.error(
      'Allure result files were not generated.'
    );

    exitCode = 1;
  }

  if (exitCode === 0) {
    executeStage(
      'Sanitized Public Report Generation',
      ['run', 'report:public']
    );
  } else {
    console.log(
      'Public report generation skipped because ' +
      'a required execution stage failed.'
    );
  }

  console.log(
    '\n=== Container Execution Summary ==='
  );

  console.log(
    `Docker regression: ${
      exitCode === 0 ? 'PASSED' : 'FAILED'
    }`
  );

  process.exitCode = exitCode;
}

function exportContainerArtifacts(
  containerName,
  outputDir,
  containerExitCode
) {
  fs.mkdirSync(outputDir, {
    recursive: true,
  });

  const artifacts = [
    'playwright-report',
    'allure-results',
    'allure-report',
    'allure-history.jsonl',
    'test-results',
  ];

  let exportFailed = false;

  console.log(
    '\n=== Docker Artifact Export ==='
  );

  for (const artifact of artifacts) {
    const destination = path.relative(
      root,
      path.join(outputDir, artifact)
    );

    const result = run('docker', [
      'cp',
      `${containerName}:/app/${artifact}`,
      destination,
    ]);

    if (result.status !== 0) {
      console.error(
        `Artifact unavailable or export failed: ${artifact}`
      );

      exportFailed = true;
    } else {
      console.log(`Exported: ${artifact}`);
    }
  }

  const logFile = path.join(
    outputDir,
    'container.log'
  );

  const logDescriptor = fs.openSync(
    logFile,
    'w'
  );

  try {
    const result = run(
      'docker',
      ['logs', containerName],
      {
        stdio: [
          'ignore',
          logDescriptor,
          logDescriptor,
        ],
      }
    );

    if (result.status !== 0) {
      exportFailed = true;
    }
  } finally {
    fs.closeSync(logDescriptor);
  }

  fs.writeFileSync(
    path.join(outputDir, 'execution-summary.json'),
    JSON.stringify(
      {
        containerName,
        imageName,
        playwrightVersion: getPlaywrightVersion(),
        containerExitCode,
        artifactExportSucceeded: !exportFailed,
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    ),
    'utf8'
  );

  console.log(
    `Artifacts directory: ${outputDir}`
  );

  return !exportFailed;
}

function runDockerRegression() {
  // Rebuild using the current source and lockfile.
  // Docker may reuse unchanged build layers.
  buildImage();

  const runId = createRunId();

  const containerName =
    `saucedemo-e2e-${runId.toLowerCase()}`;

  const outputDir = path.join(
    artifactRoot,
    runId
  );

  console.log(
    '\n=== Create Regression Container ==='
  );

  console.log(
    `Container: ${containerName}`
  );

  requireSuccess('docker', [
    'create',
    '--name',
    containerName,
    '--init',
    '--ipc=host',
    imageName,
  ]);

  console.log(
    '\n=== Start Regression Container ==='
  );

  const startResult = run('docker', [
    'start',
    '--attach',
    containerName,
  ]);

  const state = JSON.parse(
    captureDocker([
      'inspect',
      '--format',
      '{{json .State}}',
      containerName,
    ])
  );

  if (state.Status !== 'exited') {
    throw new Error(
      `Container did not finish normally: ${containerName}`
    );
  }

  const artifactsExported =
    exportContainerArtifacts(
      containerName,
      outputDir,
      state.ExitCode
    );

  if (artifactsExported) {
    requireSuccess('docker', [
      'rm',
      containerName,
    ]);

    console.log(
      'Completed container removed.'
    );
  } else {
    console.log(
      'Container retained for investigation.'
    );

    console.log(
      `Container name: ${containerName}`
    );
  }

  const successful =
    startResult.status === 0 &&
    state.ExitCode === 0 &&
    artifactsExported;

  console.log(
    '\n=== Final Docker Verification ==='
  );

  console.log(
    `Container exit code: ${state.ExitCode}`
  );

  console.log(
    `Artifact export: ${
      artifactsExported ? 'PASSED' : 'FAILED'
    }`
  );

  console.log(
    `Docker regression: ${
      successful ? 'PASSED' : 'FAILED'
    }`
  );

  process.exitCode = successful ? 0 : 1;
}

try {
  const action = process.argv[2];

  switch (action) {
    case 'build':
      buildImage();
      break;

    case 'test':
      runDockerRegression();
      break;

    case 'execute':
      executeContainerPipeline();
      break;

    default:
      throw new Error(
        'Supported commands: build, test, execute'
      );
  }
} catch (error) {
  console.error(
    `Docker operation failed: ${error.message}`
  );

  process.exitCode = 1;
}

