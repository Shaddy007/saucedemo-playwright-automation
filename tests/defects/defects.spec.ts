import {
  test,
  expect,
} from '../../fixtures/testFixtures';

import productData from '../../test-data/products.json';
import userData from '../../test-data/users.json';

// Ensure defect tests start without authenticated storage
test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});

const { products } = productData;
const { users, passwords } = userData;

type Product = (typeof products)[number];

// ======================================================
// TEST DATA
// ======================================================

function getProductById(productId: number): Product {
  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    throw new Error(
      `Product with ID ${productId} was not found`
    );
  }

  return product;
}

const boltTShirt = getProductById(1);

type ProductImageResult = {
  productName: string;
  expectedSource: string;
  actualSource: string;
};

// ======================================================
// COMMON TEST PRECONDITIONS
// ======================================================

test.beforeEach(
  async ({
    page,
    loginPage,
    inventoryPage,
    shoppingCart,
  }, testInfo) => {
    await test.step(
      'Log in using the problem user account',
      async () => {
        await loginPage.goto();

        await expect(page).toHaveURL('/');

        await expect(
          loginPage.usernameInput
        ).toBeVisible();

        await loginPage.login(
          users.problem,
          passwords.valid
        );
      }
    );

    await test.step(
      'Verify authenticated inventory readiness',
      async () => {
        await expect(page).toHaveURL(
          '/inventory.html'
        );

        await expect(
          inventoryPage.pageTitle
        ).toBeVisible();

        await expect(
          inventoryPage.pageTitle
        ).toHaveText('Products');

        await expect(
          inventoryPage.inventoryItems
        ).toHaveCount(products.length);

        await expect(
          shoppingCart.cartLink
        ).toBeVisible();

        await expect(
          shoppingCart.cartBadge
        ).toHaveCount(0);
      }
    );

    await testInfo.attach(
      'Defect Test Environment',
      {
        body: JSON.stringify(
          {
            username: users.problem,
            browserProject: testInfo.project.name,
            applicationUrl: page.url(),
            executionTime: new Date().toISOString(),
          },
          null,
          2
        ),
        contentType: 'application/json',
      }
    );
  }
);

// ======================================================
// DEF-001
// ======================================================

// Detect incorrect product images for the problem user
test('DEF-001 | Verify correct inventory product images for problem user @defect',
  async ({
    page,
    inventoryPage,
  }, testInfo) => {
    const imageResults: ProductImageResult[] = [];

    await test.step(
      'Collect expected and actual product image sources',
      async () => {
        for (const product of products) {
          await test.step(
            `Inspect image: ${product.name}`,
            async () => {
              const productCard =
                inventoryPage.getProductCard(
                  product.name
                );

              await expect(
                productCard
              ).toHaveCount(1);

              await expect(
                productCard
              ).toBeVisible();

              await expect(
                inventoryPage.getProductName(
                  productCard
                )
              ).toHaveText(product.name);

              const image =
                inventoryPage.getProductImage(
                  productCard
                );

              await expect(image).toHaveCount(1);
              await expect(image).toBeVisible();

              // Verify that the image has loaded
              await expect.poll(
                async () => {
                  return image.evaluate(
                    (element) => {
                      const img =
                        element as HTMLImageElement;

                      return (
                        img.complete &&
                        img.naturalWidth > 0
                      );
                    }
                  );
                }
              ).toBe(true);

              // Normalize the actual image URL
              const actualSource =
                await image.evaluate(
                  (element) => {
                    const img =
                      element as HTMLImageElement;

                    return new URL(
                      img.src
                    ).pathname;
                  }
                );

              const expectedSource = new URL(
                product.imageSrc,
                page.url()
              ).pathname;

              imageResults.push({
                productName: product.name,
                expectedSource,
                actualSource,
              });
            }
          );
        }
      }
    );

    const mismatchedImages = imageResults.filter(
      (result) =>
        result.actualSource !==
        result.expectedSource
    );

    const uniqueActualImages = new Set(
      imageResults.map(
        (result) => result.actualSource
      )
    ).size;

    await test.step(
      'Capture product image defect evidence',
      async () => {
        await testInfo.attach(
          'Product Image Comparison',
          {
            body: JSON.stringify(
              {
                inspectedProducts:
                  imageResults.length,
                mismatchedImages:
                  mismatchedImages.length,
                uniqueActualImages,
                imageResults,
              },
              null,
              2
            ),
            contentType: 'application/json',
          }
        );

        await testInfo.attach(
          'Problem User Inventory Screenshot',
          {
            body: await page.screenshot({
              fullPage: true,
            }),
            contentType: 'image/png',
          }
        );
      }
    );

    await test.step(
      'Validate correct product image mapping',
      async () => {
        const knownDefectSignature =
          uniqueActualImages === 1 &&
          mismatchedImages.length > 0;

        const correctBehavior =
          mismatchedImages.length === 0;

        // Mark only the known defect pattern or
        // a potential fix as an expected failure.
        // Unrelated image mismatches remain failures.
        test.fail(
          knownDefectSignature || correctBehavior,
          'BUG-001: Problem user displays the same incorrect product image.'
        );

        // Assert correct business behavior
        expect(
          mismatchedImages,
          'Every product should display its own expected image'
        ).toEqual([]);
      }
    );
  }
);

// ======================================================
// DEF-002
// ======================================================

// Detect the inability to add an eligible product
test('DEF-002 | Verify Bolt T-Shirt can be added to cart by problem user @defect',
  async ({
    page,
    inventoryPage,
    shoppingCart,
    cartPage,
  }, testInfo) => {
    const productCard =
      inventoryPage.getProductCard(
        boltTShirt.name
      );

    const addButton =
      inventoryPage.getAddToCartButton(
        productCard
      );

    const removeButton =
      inventoryPage.getRemoveButton(
        productCard
      );

    await test.step(
      'Verify initial product and cart state',
      async () => {
        await expect(productCard).toHaveCount(1);
        await expect(productCard).toBeVisible();

        await expect(
          inventoryPage.getProductName(
            productCard
          )
        ).toHaveText(boltTShirt.name);

        await expect(
          inventoryPage.getProductPrice(
            productCard
          )
        ).toHaveText(
          `$${boltTShirt.price.toFixed(2)}`
        );

        await expect(addButton).toBeVisible();
        await expect(addButton).toBeEnabled();
        await expect(addButton).toHaveText(
          'Add to cart'
        );

        await expect(removeButton).toHaveCount(0);

        await expect(
          shoppingCart.cartBadge
        ).toHaveCount(0);

        await testInfo.attach(
          'Before Adding Bolt T-Shirt',
          {
            body: await page.screenshot(),
            contentType: 'image/png',
          }
        );
      }
    );

    await test.step(
      'Attempt to add Bolt T-Shirt to the shopping cart',
      async () => {
        await inventoryPage.addProductToCart(
          boltTShirt.name
        );

        await expect(page).toHaveURL(
          '/inventory.html'
        );

        await testInfo.attach(
          'After Clicking Add to Cart',
          {
            body: await page.screenshot(),
            contentType: 'image/png',
          }
        );
      }
    );

    // Capture the actual inventory state after the action
    const actualInventoryState = {
      addButtonVisible:
        await addButton.isVisible(),
      removeButtonVisible:
        await removeButton.isVisible(),
      badgeTexts:
        await shoppingCart.cartBadge.allTextContents(),
    };

    await test.step(
      'Open the shopping cart to inspect actual contents',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL('/cart.html');

        await expect(
          cartPage.pageTitle
        ).toBeVisible();

        await expect(
          cartPage.pageTitle
        ).toHaveText('Your Cart');
      }
    );

    const actualCartProducts =
      await cartPage.cartItems
        .getByTestId('inventory-item-name')
        .allTextContents();

    const actualResult = {
      ...actualInventoryState,
      cartProducts: actualCartProducts,
    };

    const expectedResult = {
      addButtonVisible: false,
      removeButtonVisible: true,
      badgeTexts: ['1'],
      cartProducts: [boltTShirt.name],
    };

    await test.step(
      'Capture expected versus actual cart evidence',
      async () => {
        await testInfo.attach(
          'Add to Cart Defect Comparison',
          {
            body: JSON.stringify(
              {
                productId: boltTShirt.id,
                productName: boltTShirt.name,
                expectedResult,
                actualResult,
              },
              null,
              2
            ),
            contentType: 'application/json',
          }
        );

        await testInfo.attach(
          'Cart Contents After Add Attempt',
          {
            body: await page.screenshot({
              fullPage: true,
            }),
            contentType: 'image/png',
          }
        );
      }
    );

    await test.step(
      'Verify the product was successfully added',
      async () => {
        const knownDefectSignature =
          actualResult.addButtonVisible &&
          !actualResult.removeButtonVisible &&
          actualResult.badgeTexts.length === 0 &&
          actualResult.cartProducts.length === 0;

        const correctBehavior =
          !actualResult.addButtonVisible &&
          actualResult.removeButtonVisible &&
          actualResult.badgeTexts.length === 1 &&
          actualResult.badgeTexts[0] === '1' &&
          actualResult.cartProducts.length === 1 &&
          actualResult.cartProducts[0] ===
            boltTShirt.name;

        // Track the known defect without accepting
        // unrelated failure patterns.
        test.fail(
          knownDefectSignature || correctBehavior,
          'BUG-002: Problem user cannot add Sauce Labs Bolt T-Shirt to the cart.'
        );

        // Assert correct business behavior
        expect(
          actualResult,
          'Adding an eligible product should update the button, badge and cart contents'
        ).toEqual(expectedResult);
      }
    );
  }
);