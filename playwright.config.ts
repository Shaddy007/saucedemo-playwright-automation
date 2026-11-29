
import { defineConfig, devices } from '@playwright/test';

const authFile = 'playwright/.auth/standard-user.json';

// Tests that require a fresh unauthenticated context
const unauthenticatedTests = [
  '**/auth/**/*.spec.ts',
  '**/defects/**/*.spec.ts',
];

// Tests excluded from authenticated browser projects
const authenticatedTestIgnore = [
  ...unauthenticatedTests,
  '**/example.spec.ts',
];

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: [
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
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
