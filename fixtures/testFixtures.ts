
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Menu } from '../components/Menu';

// Define custom fixture types
type TestFixtures = {
  loginPage: LoginPage;
  menu: Menu;
};

// Extend Playwright's built-in test fixtures
export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  menu: async ({ page }, use) => {
    const menu = new Menu(page);
    await use(menu);
  },
});

// Re-export Playwright assertions
export { expect } from '@playwright/test';
