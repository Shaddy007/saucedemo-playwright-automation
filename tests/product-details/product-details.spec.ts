import type { Page } from '@playwright/test';
import { test, expect } from '../../fixtures/testFixtures';
import type { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import productData from '../../test-data/products.json';

const { products } = productData;

type Product = (typeof products)[number];

// Retrieve the target product from centralized test data
const targetProduct = products.find(
  (product) => product.id === 4
);

if (!targetProduct) {
  throw new Error('Target product with ID 4 was not found');
}

// Verify successful product details navigation
async function verifyDetailsPage(
  page: Page,
  productDetailsPage: ProductDetailsPage,
  product: Product
): Promise<void> {
  await expect(page).toHaveURL(
    `/inventory-item.html?id=${product.id}`
  );

  await expect(
    productDetailsPage.backToProductsButton
  ).toBeVisible();
}

// Verify the current product identity
async function verifyProductIdentity(
  productDetailsPage: ProductDetailsPage,
  product: Product
): Promise<void> {
  await expect(
    productDetailsPage.productName
  ).toHaveCount(1);

  await expect(
    productDetailsPage.productName
  ).toBeVisible();

  await expect(
    productDetailsPage.productName
  ).toHaveText(product.name);
}

// Verify an empty cart and the available add-to-cart button
async function verifyEmptyCart(
  productDetailsPage: ProductDetailsPage
): Promise<void> {
  await expect(
    productDetailsPage.cartLink
  ).toBeVisible();

  await expect(
    productDetailsPage.cartBadge
  ).toHaveCount(0);

  await expect(
    productDetailsPage.addToCartButton
  ).toBeVisible();

  await expect(
    productDetailsPage.addToCartButton
  ).toBeEnabled();

  await expect(
    productDetailsPage.addToCartButton
  ).toHaveText('Add to cart');

  await expect(
    productDetailsPage.removeButton
  ).toHaveCount(0);
}

// Verify the cart state after adding a single product
async function verifySingleItemCart(
  productDetailsPage: ProductDetailsPage
): Promise<void> {
  await expect(
    productDetailsPage.removeButton
  ).toBeVisible();

  await expect(
    productDetailsPage.removeButton
  ).toBeEnabled();

  await expect(
    productDetailsPage.removeButton
  ).toHaveText('Remove');

  await expect(
    productDetailsPage.addToCartButton
  ).toHaveCount(0);

  await expect(
    productDetailsPage.cartBadge
  ).toHaveCount(1);

  await expect(
    productDetailsPage.cartBadge
  ).toBeVisible();

  await expect(
    productDetailsPage.cartBadge
  ).toHaveText('1');
}

// Verify product details navigation through the product name
test('PD-001 | Open product details by clicking product name @smoke @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    await inventoryPage.goto();

    await test.step('Verify the target product is available', async () => {
      const productCard = inventoryPage.getProductCard(
        targetProduct.name
      );

      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      await expect(
        inventoryPage.getProductName(productCard)
      ).toHaveText(targetProduct.name);
    });

    await test.step('Open product details through the product name', async () => {
      await inventoryPage.openProductByName(
        targetProduct.id
      );
    });

    await test.step('Verify product details page navigation', async () => {
      await verifyDetailsPage(
        page,
        productDetailsPage,
        targetProduct
      );

      await verifyProductIdentity(
        productDetailsPage,
        targetProduct
      );
    });
  }
);

// Verify product details navigation through the product image
test('PD-002 | Open product details by clicking product image @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    await inventoryPage.goto();

    await test.step('Verify the target product image is available', async () => {
      const productCard = inventoryPage.getProductCard(
        targetProduct.name
      );

      const productImage = inventoryPage.getProductImage(
        productCard
      );

      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      await expect(productImage).toHaveCount(1);
      await expect(productImage).toBeVisible();

      await expect(productImage).toHaveAttribute(
        'alt',
        targetProduct.name
      );
    });

    await test.step('Open product details through the product image', async () => {
      await inventoryPage.openProductByImage(
        targetProduct.id
      );
    });

    await test.step('Verify product details page navigation', async () => {
      await verifyDetailsPage(
        page,
        productDetailsPage,
        targetProduct
      );

      await verifyProductIdentity(
        productDetailsPage,
        targetProduct
      );
    });
  }
);

// Verify product name, description, price, and image
test('PD-003 | Verify product name, description, price and image @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    for (const product of products) {
      await test.step(`Verify details for ${product.name}`, async () => {
        await inventoryPage.goto();

        await expect(page).toHaveURL('/inventory.html');

        await inventoryPage.openProductByName(product.id);

        await verifyDetailsPage(
          page,
          productDetailsPage,
          product
        );

        await verifyProductIdentity(
          productDetailsPage,
          product
        );

        // Verify product description
        await expect(
          productDetailsPage.productDescription
        ).toHaveCount(1);

        await expect(
          productDetailsPage.productDescription
        ).toBeVisible();

        await expect(
          productDetailsPage.productDescription
        ).toHaveText(product.description);

        // Verify product price
        await expect(
          productDetailsPage.productPrice
        ).toHaveCount(1);

        await expect(
          productDetailsPage.productPrice
        ).toBeVisible();

        await expect(
          productDetailsPage.productPrice
        ).toHaveText(`$${product.price.toFixed(2)}`);

        // Verify product image
        const productImage =
          productDetailsPage.getProductImage(
            product.detailsImageTestId
          );

        await expect(productImage).toHaveCount(1);
        await expect(productImage).toBeVisible();

        await expect(productImage).toHaveAttribute(
          'src',
          product.imageSrc
        );

        await expect(productImage).toHaveAttribute(
          'alt',
          product.name
        );

        // Verify successful image loading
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

// Verify navigation back to the inventory page
test('PD-004 | Verify navigation back to inventory @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    await inventoryPage.goto();

    await expect(page).toHaveURL('/inventory.html');

    for (const product of products) {
      await test.step(`Verify back navigation from ${product.name}`, async () => {
        await inventoryPage.openProductByName(product.id);

        await verifyDetailsPage(
          page,
          productDetailsPage,
          product
        );

        await verifyProductIdentity(
          productDetailsPage,
          product
        );

        // Navigate back to inventory
        await productDetailsPage.backToProducts();

        await expect(page).toHaveURL('/inventory.html');

        await expect(
          inventoryPage.pageTitle
        ).toBeVisible();

        await expect(
          inventoryPage.pageTitle
        ).toHaveText('Products');

        // Verify the complete product catalog
        await expect(
          inventoryPage.inventoryItems
        ).toHaveCount(products.length);

        for (const expectedProduct of products) {
          const productCard = inventoryPage.getProductCard(
            expectedProduct.name
          );

          await expect(productCard).toHaveCount(1);
          await expect(productCard).toBeVisible();
        }

        await expect(
          productDetailsPage.backToProductsButton
        ).toHaveCount(0);
      });
    }
  }
);

// Verify add and remove functionality from product details
test('PD-005 | Verify add and remove product from product details @smoke @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    for (const product of products) {
      await test.step(`Verify cart functionality for ${product.name}`, async () => {
        await inventoryPage.goto();

        await expect(page).toHaveURL('/inventory.html');

        await inventoryPage.openProductByName(product.id);

        await verifyDetailsPage(
          page,
          productDetailsPage,
          product
        );

        await verifyProductIdentity(
          productDetailsPage,
          product
        );

        await test.step('Verify initial cart state', async () => {
          await verifyEmptyCart(productDetailsPage);
        });

        await test.step('Add product and verify cart state', async () => {
          await productDetailsPage.addToCart();

          await verifySingleItemCart(productDetailsPage);

          await expect(page).toHaveURL(
            `/inventory-item.html?id=${product.id}`
          );
        });

        await test.step('Remove product and verify empty cart state', async () => {
          await productDetailsPage.removeFromCart();

          await verifyEmptyCart(productDetailsPage);

          await expect(page).toHaveURL(
            `/inventory-item.html?id=${product.id}`
          );
        });
      });
    }
  }
);