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

// Verify product sorting by name (A to Z)
test('INV-004 | Verify product sorting by name (A-Z) @regression',
  async ({ inventoryPage }) => {
    // Prepare expected alphabetical orders
    const expectedAscendingNames = products
      .map((product) => product.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    const expectedDescendingNames = [
      ...expectedAscendingNames
    ].reverse();

    await inventoryPage.goto();

    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    await test.step('Establish descending product order', async () => {
      await inventoryPage.sortProducts('za');

      await expect(inventoryPage.sortDropdown).toHaveValue('za');

      await expect(inventoryPage.productNames).toHaveText(
        expectedDescendingNames
      );
    });

    await test.step('Sort products by name in ascending order', async () => {
      await inventoryPage.sortProducts('az');

      await expect(inventoryPage.sortDropdown).toHaveValue('az');
    });

    await test.step('Verify ascending alphabetical order', async () => {
      await expect(inventoryPage.productNames).toHaveText(
        expectedAscendingNames
      );
    });
  }
);

// Verify product sorting by name (Z to A)
test('INV-005 | Verify product sorting by name (Z-A) @regression',
  async ({ inventoryPage }) => {
    // Prepare expected alphabetical orders
    const expectedAscendingNames = products
      .map((product) => product.name)
      .sort((a, b) => a.localeCompare(b, 'en'));

    const expectedDescendingNames = [
      ...expectedAscendingNames
    ].reverse();

    await inventoryPage.goto();

    // Verify the total number of products
    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    await test.step('Establish ascending product order', async () => {
      await inventoryPage.sortProducts('az');

      await expect(inventoryPage.sortDropdown).toHaveValue('az');

      await expect(inventoryPage.productNames).toHaveText(
        expectedAscendingNames
      );
    });

    await test.step('Sort products by name in descending order', async () => {
      await inventoryPage.sortProducts('za');

      await expect(inventoryPage.sortDropdown).toHaveValue('za');
    });

    await test.step('Verify descending alphabetical order', async () => {
      await expect(inventoryPage.productNames).toHaveText(
        expectedDescendingNames
      );
    });
  }
);

// Verify product sorting by price (Low to High)
test('INV-006 | Verify product sorting by price (Low to High) @regression',
  async ({ inventoryPage }) => {
    // Prepare expected numeric price orders
    const ascendingPrices = products
      .map((product) => product.price)
      .sort((a, b) => a - b);

    const descendingPrices = [
      ...ascendingPrices
    ].reverse();

    // Format prices to match the application UI
    const expectedAscendingPrices = ascendingPrices.map(
      (price) => `$${price.toFixed(2)}`
    );

    const expectedDescendingPrices = descendingPrices.map(
      (price) => `$${price.toFixed(2)}`
    );

    await inventoryPage.goto();

    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    await test.step('Establish descending price order', async () => {
      await inventoryPage.sortProducts('hilo');

      await expect(inventoryPage.sortDropdown).toHaveValue('hilo');

      await expect(inventoryPage.productPrices).toHaveText(
        expectedDescendingPrices
      );
    });

    await test.step('Sort products by price from low to high', async () => {
      await inventoryPage.sortProducts('lohi');

      await expect(inventoryPage.sortDropdown).toHaveValue('lohi');
    });

    await test.step('Verify ascending numerical price order', async () => {
      await expect(inventoryPage.productPrices).toHaveText(
        expectedAscendingPrices
      );
    });

    await test.step('Verify product integrity after sorting', async () => {
      await expect(inventoryPage.inventoryItems).toHaveCount(
        products.length
      );

      for (const product of products) {
        const productCard = inventoryPage.getProductCard(product.name);

        await expect(productCard).toHaveCount(1);
        await expect(productCard).toBeVisible();

        await expect(
          inventoryPage.getProductPrice(productCard)
        ).toHaveText(`$${product.price.toFixed(2)}`);
      }
    });
  }
);

// Verify product sorting by price (High to Low)
test('INV-007 | Verify product sorting by price (High to Low) @regression',
  async ({ inventoryPage }) => {
    // Prepare expected numeric price orders
    const ascendingPrices = products
      .map((product) => product.price)
      .sort((a, b) => a - b);

    const descendingPrices = [
      ...ascendingPrices
    ].reverse();

    // Format prices to match the application UI
    const expectedAscendingPrices = ascendingPrices.map(
      (price) => `$${price.toFixed(2)}`
    );

    const expectedDescendingPrices = descendingPrices.map(
      (price) => `$${price.toFixed(2)}`
    );

    await inventoryPage.goto();

    await expect(inventoryPage.inventoryItems).toHaveCount(
      products.length
    );

    await test.step('Establish ascending price order', async () => {
      await inventoryPage.sortProducts('lohi');

      await expect(inventoryPage.sortDropdown).toHaveValue('lohi');

      await expect(inventoryPage.productPrices).toHaveText(
        expectedAscendingPrices
      );
    });

    await test.step('Sort products by price from high to low', async () => {
      await inventoryPage.sortProducts('hilo');

      await expect(inventoryPage.sortDropdown).toHaveValue('hilo');
    });

    await test.step('Verify descending numerical price order', async () => {
      await expect(inventoryPage.productPrices).toHaveText(
        expectedDescendingPrices
      );
    });

    await test.step('Verify product integrity after sorting', async () => {
      await expect(inventoryPage.inventoryItems).toHaveCount(
        products.length
      );

      for (const product of products) {
        const productCard = inventoryPage.getProductCard(product.name);

        await expect(productCard).toHaveCount(1);
        await expect(productCard).toBeVisible();

        await expect(
          inventoryPage.getProductPrice(productCard)
        ).toHaveText(`$${product.price.toFixed(2)}`);
      }
    });
  }
);