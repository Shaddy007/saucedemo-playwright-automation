import { test, expect } from '../../fixtures/testFixtures';

// Verify product details navigation through the product name
test('PD-001 | Open product details by clicking product name @smoke @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    const productId = 4;
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();

    await test.step('Verify the target product is available', async () => {
      const productCard = inventoryPage.getProductCard(productName);

      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      await expect(
        inventoryPage.getProductName(productCard)
      ).toHaveText(productName);
    });

    await test.step('Open product details through the product name', async () => {
      await inventoryPage.openProductByName(productId);
    });

    await test.step('Verify product details page navigation', async () => {
      await expect(page).toHaveURL(
        `/inventory-item.html?id=${productId}`
      );

      await expect(
        productDetailsPage.backToProductsButton
      ).toBeVisible();
    });
  }
);