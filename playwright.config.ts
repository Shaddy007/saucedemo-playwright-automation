
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Location of all test files
  testDir: './tests',

  // Run independent tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests only in CI
  retries: process.env.CI ? 2 : 0,

  // Use one worker in CI for stability
  workers: process.env.CI ? 1 : undefined,

  // HTML test reporting
  reporter: [
    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],
  ],

  // Shared settings for all browser projects
  use: {
    // SauceDemo application URL
    baseURL: 'https://www.saucedemo.com',

    // SauceDemo uses data-test attributes
    testIdAttribute: 'data-test',

    // Capture debugging information on failures
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // Cross-browser execution
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
