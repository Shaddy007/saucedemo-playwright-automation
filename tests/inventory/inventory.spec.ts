import { test, expect } from '../../fixtures/testFixtures';
import productData from '../../test-data/products.json';

const { products } = productData;

// Verify product inventory count
test('INV-001 | Verify product inventory count @smoke @regression',
  async ({ page, inventoryPage }) => {
    const expectedProductCount = products.length;

    await inventoryPage.goto();

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.pageTitle).toBeVisible();
    await expect(inventoryPage.pageTitle).toHaveText('Products');

    await expect(inventoryPage.inventoryItems).toHaveCount(
      expectedProductCount
    );

    for (const product of await inventoryPage.inventoryItems.all()) {
      await expect(product).toBeVisible();
    }
  }
);

// Verify product names and prices
test('INV-002 | Verify product names and prices @regression',
  async ({ inventoryPage }) => {
    await inventoryPage.goto();

    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    for (const product of products) {
      const productCard = inventoryPage.getProductCard(product.name);

      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      await expect(
        inventoryPage.getProductName(productCard)
      ).toHaveText(product.name);

      await expect(
        inventoryPage.getProductPrice(productCard)
      ).toHaveText(`$${product.price.toFixed(2)}`);
    }
  }
);

// Verify product images
test('INV-003 | Verify product images are displayed correctly @regression',
  async ({ inventoryPage }) => {
    await inventoryPage.goto();

    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    for (const product of products) {
      await test.step(`Verify image for ${product.name}`, async () => {
        const productCard = inventoryPage.getProductCard(product.name);
        const productImage = inventoryPage.getProductImage(productCard);

        // Verify the product exists exactly once
        await expect(productCard).toHaveCount(1);

        // Verify image count and visibility
        await expect(productImage).toHaveCount(1);
        await expect(productImage).toBeVisible();

        // Verify expected image source
        await expect(productImage).toHaveAttribute(
          'src',
          product.imageSrc
        );

        // Verify alternative text
        await expect(productImage).toHaveAttribute(
          'alt',
          product.name
        );

        // Verify the image has successfully loaded
        await expect.poll(
          async () => {
            return productImage.evaluate((element) => {
              const image = element as HTMLImageElement;

              return (
                image.complete &&
                image.naturalWidth > 0 &&
                image.naturalHeight > 0
              );
            });
          },
          {
            message: `Image should load successfully for ${product.name}`,
          }
        ).toBe(true);
      });
    }
  }
);