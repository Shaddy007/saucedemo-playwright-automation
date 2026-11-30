import { test, expect } from '../../fixtures/testFixtures';
import productData from '../../test-data/products.json';

const { products } = productData;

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

// Verify product details navigation through the product image
test('PD-002 | Open product details by clicking product image @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    const productId = 4;
    const productName = 'Sauce Labs Backpack';

    await inventoryPage.goto();

    await test.step('Verify the target product image is available', async () => {
      const productCard = inventoryPage.getProductCard(productName);
      const productImage = inventoryPage.getProductImage(productCard);

      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      await expect(productImage).toHaveCount(1);
      await expect(productImage).toBeVisible();

      await expect(productImage).toHaveAttribute(
        'alt',
        productName
      );
    });

    await test.step('Open product details through the product image', async () => {
      await inventoryPage.openProductByImage(productId);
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

// Verify product name, description, price, and image
test('PD-003 | Verify product name, description, price and image @regression',
  async ({ page, inventoryPage, productDetailsPage }) => {
    for (const product of products) {
      await test.step(`Verify details for ${product.name}`, async () => {
        // Navigate to the inventory page
        await inventoryPage.goto();

        await expect(page).toHaveURL('/inventory.html');

        // Open the corresponding product details page
        await inventoryPage.openProductByName(product.id);

        // Verify navigation before accessing product details
        await expect(page).toHaveURL(
          `/inventory-item.html?id=${product.id}`
        );

        await expect(
          productDetailsPage.backToProductsButton
        ).toBeVisible();

        // Verify unique product details elements
        await expect(
          productDetailsPage.productName
        ).toHaveCount(1);

        await expect(
          productDetailsPage.productDescription
        ).toHaveCount(1);

        await expect(
          productDetailsPage.productPrice
        ).toHaveCount(1);

        // Verify product name
        await expect(
          productDetailsPage.productName
        ).toBeVisible();

        await expect(
          productDetailsPage.productName
        ).toHaveText(product.name);

        // Verify product description
        await expect(
          productDetailsPage.productDescription
        ).toBeVisible();

        await expect(
          productDetailsPage.productDescription
        ).toHaveText(product.description);

        // Verify product price
        await expect(
          productDetailsPage.productPrice
        ).toBeVisible();

        await expect(
          productDetailsPage.productPrice
        ).toHaveText(`$${product.price.toFixed(2)}`);

        // Locate the verified product details image
        const productImage =
          productDetailsPage.getProductImage(
            product.detailsImageTestId
          );

        // Verify image count and visibility
        await expect(productImage).toHaveCount(1);
        await expect(productImage).toBeVisible();

        // Verify image source and alternative text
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
        // Open the product details page
        await inventoryPage.openProductByName(product.id);

        await expect(page).toHaveURL(
          `/inventory-item.html?id=${product.id}`
        );

        await expect(
          productDetailsPage.backToProductsButton
        ).toBeVisible();

        await expect(
          productDetailsPage.productName
        ).toHaveCount(1);

        await expect(
          productDetailsPage.productName
        ).toHaveText(product.name);

        // Navigate back using the application's back button
        await productDetailsPage.backToProducts();

        // Verify the inventory page URL and title
        await expect(page).toHaveURL('/inventory.html');

        await expect(
          inventoryPage.pageTitle
        ).toBeVisible();

        await expect(
          inventoryPage.pageTitle
        ).toHaveText('Products');

        // Verify the complete product catalog is restored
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

        // Verify the product details page is no longer displayed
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

        await expect(page).toHaveURL(
          `/inventory-item.html?id=${product.id}`
        );

        await expect(
          productDetailsPage.backToProductsButton
        ).toBeVisible();

        await expect(
          productDetailsPage.productName
        ).toHaveCount(1);

        await expect(
          productDetailsPage.productName
        ).toHaveText(product.name);

        // Verify the initial empty cart state
        await test.step('Verify initial cart state', async () => {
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
        });

        // Add the current product to the cart
        await test.step('Add product and verify cart state', async () => {
          await productDetailsPage.addToCart();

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

          await expect(page).toHaveURL(
            `/inventory-item.html?id=${product.id}`
          );
        });

        // Remove the current product from the cart
        await test.step('Remove product and verify empty cart state', async () => {
          await productDetailsPage.removeFromCart();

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

          await expect(
            productDetailsPage.cartBadge
          ).toHaveCount(0);

          await expect(
            productDetailsPage.cartLink
          ).toBeVisible();

          await expect(page).toHaveURL(
            `/inventory-item.html?id=${product.id}`
          );
        });
      });
    }
  }
);