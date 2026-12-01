import { formatCurrency, toCents } from '../../utils/priceCalculator';
import { products } from '../../test-data/productData';
import { test, expect } from '../../fixtures/testFixtures';
import type { SortOption } from '../../pages/InventoryPage';

// Prepare expected alphabetical product orders
const ascendingNames = products
  .map((product) => product.name)
  .sort((a, b) => a.localeCompare(b, 'en'));

const descendingNames = [...ascendingNames].reverse();

// Prepare expected numerical price orders
const ascendingPrices = products
  .map((product) => product.price)
  .sort((a, b) => a - b)
  .map((price) => formatCurrency(toCents(price)));

const descendingPrices = [...ascendingPrices].reverse();

// Define expected sequences for each sorting option
const expectedOrders: Record<SortOption, string[]> = {
  az: ascendingNames,
  za: descendingNames,
  lohi: ascendingPrices,
  hilo: descendingPrices,
};

// Define sorting test case structure
type SortingTestCase = {
  id: string;
  title: string;
  initialOption: SortOption;
  targetOption: SortOption;
  sortBy: 'name' | 'price';
};

// Define sorting test datasets
const sortingTestCases: SortingTestCase[] = [
  {
    id: 'INV-004',
    title: 'Verify product sorting by name (A-Z)',
    initialOption: 'za',
    targetOption: 'az',
    sortBy: 'name',
  },
  {
    id: 'INV-005',
    title: 'Verify product sorting by name (Z-A)',
    initialOption: 'az',
    targetOption: 'za',
    sortBy: 'name',
  },
  {
    id: 'INV-006',
    title: 'Verify product sorting by price (Low to High)',
    initialOption: 'hilo',
    targetOption: 'lohi',
    sortBy: 'price',
  },
  {
    id: 'INV-007',
    title: 'Verify product sorting by price (High to Low)',
    initialOption: 'lohi',
    targetOption: 'hilo',
    sortBy: 'price',
  },
];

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
      ).toHaveText(formatCurrency(toCents(product.price)));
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

// Data-driven product sorting tests
for (const testCase of sortingTestCases) {
  test(`${testCase.id} | ${testCase.title} @regression`,
    async ({ inventoryPage }) => {
      await inventoryPage.goto();

      await expect(inventoryPage.inventoryItems).toHaveCount(
        products.length
      );

      // Select the appropriate locator for the sorting criteria
      const productLocator =
        testCase.sortBy === 'name'
          ? inventoryPage.productNames
          : inventoryPage.productPrices;

      // Establish and verify the opposite initial sorting order
      await test.step(
        `Establish initial sorting order: ${testCase.initialOption}`,
        async () => {
          await inventoryPage.sortProducts(
            testCase.initialOption
          );

          await expect(inventoryPage.sortDropdown).toHaveValue(
            testCase.initialOption
          );

          await expect(productLocator).toHaveText(
            expectedOrders[testCase.initialOption]
          );
        }
      );

      // Select the target sorting option
      await test.step(
        `Select target sorting option: ${testCase.targetOption}`,
        async () => {
          await inventoryPage.sortProducts(
            testCase.targetOption
          );

          await expect(inventoryPage.sortDropdown).toHaveValue(
            testCase.targetOption
          );
        }
      );

      // Verify the complete sorted sequence
      await test.step(
        `Verify expected ${testCase.sortBy} order: ${testCase.targetOption}`,
        async () => {
          await expect(productLocator).toHaveText(
            expectedOrders[testCase.targetOption]
          );
        }
      );

      // Preserve product integrity checks for price sorting
      if (testCase.sortBy === 'price') {
        await test.step(
          'Verify product integrity after sorting',
          async () => {
            await expect(
              inventoryPage.inventoryItems
            ).toHaveCount(products.length);

            for (const product of products) {
              const productCard =
                inventoryPage.getProductCard(product.name);

              await expect(productCard).toHaveCount(1);
              await expect(productCard).toBeVisible();

              await expect(
                inventoryPage.getProductPrice(productCard)
              ).toHaveText(formatCurrency(toCents(product.price)));
            }
          }
        );
      }
    }
  );
}
