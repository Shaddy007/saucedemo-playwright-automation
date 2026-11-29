import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { Menu } from '../components/Menu';
import { InventoryPage } from '../pages/InventoryPage';

// Define custom fixture types
type TestFixtures = {
  loginPage: LoginPage;
  menu: Menu;
  inventoryPage: InventoryPage;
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

  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },
});

// Re-export Playwright assertions
export { expect } from '@playwright/test';