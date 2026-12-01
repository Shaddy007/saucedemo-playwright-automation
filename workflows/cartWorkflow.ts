import { test, expect, type Page } from '@playwright/test';
import type { InventoryPage } from '../pages/InventoryPage';
import type { CartPage } from '../pages/CartPage';
import type { ShoppingCart } from '../components/ShoppingCart';
import type { Product } from '../test-data/productData';
import { verifyCartBadge, verifyCartContents } from '../assertions/cartAssertions';
import { verifyInventoryPage, verifyInventoryProductState } from '../assertions/inventoryAssertions';

// Add products and verify incremental cart badge updates
export async function addProducts(
  inventoryPage: InventoryPage,
  shoppingCart: ShoppingCart,
  productsToAdd: readonly Product[]
): Promise<void> {
  await verifyCartBadge(shoppingCart, 0);

  let expectedCount = 0;

  for (const product of productsToAdd) {
    await test.step(
      `Add ${product.name} to the cart`,
      async () => {
        await verifyInventoryProductState(
          inventoryPage,
          product,
          false
        );

        await inventoryPage.addProductToCart(
          product.name
        );

        expectedCount++;

        await verifyInventoryProductState(
          inventoryPage,
          product,
          true
        );

        await verifyCartBadge(
          shoppingCart,
          expectedCount
        );
      }
    );
  }
}

export async function prepareCheckoutCart(
  page: Page,
  inventoryPage: InventoryPage,
  shoppingCart: ShoppingCart,
  cartPage: CartPage,
  selectedProducts: readonly Product[]
): Promise<void> {
  await test.step('Open inventory and verify the initial empty cart', async () => {
    await inventoryPage.goto();
    await verifyInventoryPage(page, inventoryPage);
    await verifyCartBadge(shoppingCart, 0);
  });

  await test.step('Add selected products to the shopping cart', async () => {
    await addProducts(inventoryPage, shoppingCart, selectedProducts);
  });

  await test.step('Open and validate the shopping cart', async () => {
    await shoppingCart.openCart();
    await expect(page).toHaveURL('/cart.html');
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
    await verifyCartContents(cartPage, shoppingCart, selectedProducts);
    await expect(cartPage.checkoutButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeEnabled();
  });
}
