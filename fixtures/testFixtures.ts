import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { Menu } from '../components/Menu';
import { InventoryPage } from '../pages/InventoryPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { ShoppingCart } from '../components/ShoppingCart';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

import {
  generateCustomerData,
  type CustomerData,
} from '../test-data/customerFactory';

import { applyAllureMetadata } from '../reporting/allureMetadata';

// Define custom fixture types.
type TestFixtures = {
  loginPage: LoginPage;
  menu: Menu;
  inventoryPage: InventoryPage;
  productDetailsPage: ProductDetailsPage;
  shoppingCart: ShoppingCart;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  customerData: CustomerData;
  allureMetadata: void;
};

// Extend Playwright's built-in test fixtures.
export const test = base.extend<TestFixtures>({

  // Automatically apply reporting metadata to each test.
  allureMetadata: [
    async ({}, use, testInfo) => {
      await applyAllureMetadata(testInfo);
      await use();
    },
    {
      auto: true,
    },
  ],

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

  productDetailsPage: async (
    { page, shoppingCart },
    use
  ) => {
    const productDetailsPage = new ProductDetailsPage(
      page,
      shoppingCart
    );

    await use(productDetailsPage);
  },

  shoppingCart: async ({ page }, use) => {
    const shoppingCart = new ShoppingCart(page);

    await use(shoppingCart);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);

    await use(cartPage);
  },

  checkoutInformationPage: async ({ page }, use) => {
    const checkoutInformationPage =
      new CheckoutInformationPage(page);

    await use(checkoutInformationPage);
  },

  checkoutOverviewPage: async ({ page }, use) => {
    const checkoutOverviewPage =
      new CheckoutOverviewPage(page);

    await use(checkoutOverviewPage);
  },

  checkoutCompletePage: async ({ page }, use) => {
    const checkoutCompletePage =
      new CheckoutCompletePage(page);

    await use(checkoutCompletePage);
  },

  customerData: async ({}, use, testInfo) => {
    const customer = generateCustomerData();

    // Attach generated synthetic data for debugging.
    await testInfo.attach('Generated Customer Data', {
      body: JSON.stringify(customer, null, 2),
      contentType: 'application/json',
    });

    await use(customer);
  },
});

// Re-export Playwright assertions.
export { expect } from '@playwright/test';
