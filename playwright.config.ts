import { defineConfig, devices } from '@playwright/test';
import * as os from 'node:os';

const authFile = 'playwright/.auth/standard-user.json';

// Tests that require a fresh unauthenticated context
const unauthenticatedTests = [
  '**/auth/**/*.spec.ts',
  '**/defects/**/*.spec.ts',
];

// Tests excluded from authenticated browser projects
const authenticatedTestIgnore = [
  ...unauthenticatedTests,
];

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: [
    // Terminal execution summary
    ['line'],

    // Built-in Playwright HTML report
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],

    // Machine-readable execution results
    [
      'json',
      {
        outputFile: 'test-results/run-summary.json',
      },
    ],

    // Allure reporting integration
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',

        detail: false,

        suiteTitle: true,

        environmentInfo: {
          application: 'SauceDemo',
          base_url: 'https://www.saucedemo.com',
          operating_system: os.platform(),
          os_release: os.release(),
          architecture: os.arch(),
          node_version: process.version,
          execution_environment: process.env.CI
            ? 'CI'
            : 'Local',
        },

        globalLabels: [
          {
            name: 'epic',
            value: 'SauceDemo E-commerce',
          },
          {
            name: 'layer',
            value: 'UI',
          },
        ],
      },
    ],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',

    testIdAttribute: 'data-test',

    trace: 'retain-on-failure',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',
  },

  projects: [
    // Authentication setup
    {
      name: 'setup',
      testMatch: '**/setup/auth.setup.ts',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // Unauthenticated browser projects
    {
      name: 'chromium',
      testMatch: unauthenticatedTests,
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      testMatch: unauthenticatedTests,
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      testMatch: unauthenticatedTests,
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // Authenticated browser projects
    {
      name: 'chromium-authenticated',
      testIgnore: authenticatedTestIgnore,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
    },

    {
      name: 'firefox-authenticated',
      testIgnore: authenticatedTestIgnore,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Firefox'],
        storageState: authFile,
      },
    },

    {
      name: 'webkit-authenticated',
      testIgnore: authenticatedTestIgnore,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Safari'],
        storageState: authFile,
      },
    },
  ],
});
