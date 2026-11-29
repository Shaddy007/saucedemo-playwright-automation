import { test, expect } from '../../fixtures/testFixtures';
import productData from '../../test-data/products.json';

const { products } = productData;

// Verify product inventory count
test('INV-001 | Verify product inventory count @smoke @regression',
  async ({ page, inventoryPage }) => {
    const expectedProductCount = products.length;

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

// Verify product names and prices
test('INV-002 | Verify product names and prices @regression',
  async ({ inventoryPage }) => {
    await inventoryPage.goto();

    // Verify the inventory contains the expected number of products
    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    // Validate every product against the expected catalog
    for (const product of products) {
      const productCard = inventoryPage.getProductCard(product.name);

      // Verify the product exists exactly once
      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      // Verify product name
      await expect(
        inventoryPage.getProductName(productCard)
      ).toHaveText(product.name);

      // Verify product price
      await expect(
        inventoryPage.getProductPrice(productCard)
      ).toHaveText(`$${product.price.toFixed(2)}`);
    }
  }
);