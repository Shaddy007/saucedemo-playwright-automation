import { test, expect } from '../../fixtures/testFixtures';

// Verify product inventory count
test('INV-001 | Verify product inventory count @smoke @regression',
  async ({ page, inventoryPage }) => {
    const expectedProductCount = 6;

    // Navigate to the inventory page
    await inventoryPage.goto();

    // Verify inventory page URL and title
    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    // Verify the total number of products
    await expect(inventoryPage.inventoryItems).toHaveCount(
      expectedProductCount
    );

    // Verify every product card is visible
    for (const product of await inventoryPage.inventoryItems.all()) {
      await expect(product).toBeVisible();
    }
  }
);