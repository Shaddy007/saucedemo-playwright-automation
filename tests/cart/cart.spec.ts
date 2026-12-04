import { addProducts } from '../../workflows/cartWorkflow';
import {
  verifyInventoryPage,
  verifyInventoryProductState,
} from '../../assertions/inventoryAssertions';
import {
  verifyCartBadge,
  verifyCartPage,
  verifyCartContents,
} from '../../assertions/cartAssertions';
import {
  products,
  getProductById,
} from '../../test-data/productData';
import { test, expect } from '../../fixtures/testFixtures';

// ======================================================
// TEST DATA
// ======================================================

const backpack = getProductById(4);
const bikeLight = getProductById(0);
const boltTShirt = getProductById(1);

const selectedProducts = [
  backpack,
  bikeLight,
  boltTShirt,
];

// ======================================================
// CART-001
// ======================================================

// Verify adding a single product from inventory
test(
  'CART-001 | Add a single product to the cart from inventory @smoke @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    await test.step(
      'Verify initial inventory and empty cart state',
      async () => {
        await inventoryPage.goto();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyCartBadge(shoppingCart, 0);

        await verifyInventoryProductState(
          inventoryPage,
          backpack,
          false
        );
      }
    );

    await test.step(
      'Add Sauce Labs Backpack to the cart',
      async () => {
        await inventoryPage.addProductToCart(
          backpack.name
        );

        await verifyInventoryProductState(
          inventoryPage,
          backpack,
          true
        );

        await verifyCartBadge(shoppingCart, 1);
      }
    );

    await test.step(
      'Open the shopping cart page',
      async () => {
        await shoppingCart.openCart();

        await verifyCartPage(page, cartPage);
      }
    );

    await test.step(
      'Verify the added product and cart controls',
      async () => {
        await verifyCartContents(
          cartPage,
          shoppingCart,
          [backpack]
        );

        await expect(
          cartPage.checkoutButton
        ).toBeVisible();

        await expect(
          cartPage.checkoutButton
        ).toBeEnabled();
      }
    );
  }
);

// ======================================================
// CART-002
// ======================================================

// Verify adding multiple products and cart badge updates
test(
  'CART-002 | Add multiple products and verify cart badge @smoke @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    await inventoryPage.goto();

    await verifyInventoryPage(
      page,
      inventoryPage
    );

    await test.step(
      'Add all six products and verify incremental badge updates',
      async () => {
        await addProducts(
          inventoryPage,
          shoppingCart,
          products
        );
      }
    );

    await test.step(
      'Verify all selected products remain added',
      async () => {
        for (const product of products) {
          await verifyInventoryProductState(
            inventoryPage,
            product,
            true
          );
        }

        await verifyCartBadge(
          shoppingCart,
          products.length
        );
      }
    );

    await test.step(
      'Open the cart and verify all added products',
      async () => {
        await shoppingCart.openCart();

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          products
        );
      }
    );
  }
);

// ======================================================
// CART-003
// ======================================================

// Verify product information and quantities in the cart
test(
  'CART-003 | Verify product names, descriptions, prices and quantities @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    await inventoryPage.goto();

    await verifyInventoryPage(
      page,
      inventoryPage
    );

    await test.step(
      'Prepare the complete product dataset in the cart',
      async () => {
        await addProducts(
          inventoryPage,
          shoppingCart,
          products
        );

        await shoppingCart.openCart();

        await verifyCartPage(page, cartPage);
      }
    );

    await test.step(
      'Validate every product against centralized test data',
      async () => {
        await verifyCartContents(
          cartPage,
          shoppingCart,
          products
        );
      }
    );

    await test.step(
      'Verify total cart quantity matches the cart badge',
      async () => {
        const quantityTexts = await cartPage.cartItems
          .getByTestId('item-quantity')
          .allTextContents();

        const totalQuantity = quantityTexts.reduce(
          (total, quantity) => total + Number(quantity.trim()),
          0
        );

        expect(totalQuantity).toBe(products.length);

        await verifyCartBadge(
          shoppingCart,
          totalQuantity
        );
      }
    );

    await test.step(
      'Verify checkout is available',
      async () => {
        await expect(
          cartPage.checkoutButton
        ).toBeVisible();

        await expect(
          cartPage.checkoutButton
        ).toBeEnabled();
      }
    );
  }
);

// ======================================================
// CART-004
// ======================================================

// Verify removing one product from a populated cart
test(
  'CART-004 | Remove a single product from the shopping cart @smoke @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    const productToRemove = bikeLight;

    const remainingProducts = selectedProducts.filter(
      (product) => product.id !== productToRemove.id
    );

    await inventoryPage.goto();

    await verifyInventoryPage(
      page,
      inventoryPage
    );

    await test.step(
      'Prepare a cart containing three products',
      async () => {
        await addProducts(
          inventoryPage,
          shoppingCart,
          selectedProducts
        );

        await shoppingCart.openCart();

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          selectedProducts
        );
      }
    );

    await test.step(
      `Remove ${productToRemove.name} from the cart`,
      async () => {
        await cartPage.removeProduct(
          productToRemove.name
        );

        await expect(
          cartPage.getCartItem(productToRemove.name)
        ).toHaveCount(0);

        await expect(page).toHaveURL('/cart.html');

        await verifyCartBadge(
          shoppingCart,
          remainingProducts.length
        );
      }
    );

    await test.step(
      'Verify remaining products are unchanged',
      async () => {
        await verifyCartContents(
          cartPage,
          shoppingCart,
          remainingProducts
        );

        await expect(
          cartPage.checkoutButton
        ).toBeVisible();

        await expect(
          cartPage.checkoutButton
        ).toBeEnabled();
      }
    );

    await test.step(
      'Verify removed product state in inventory',
      async () => {
        await cartPage.continueShopping();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyInventoryProductState(
          inventoryPage,
          productToRemove,
          false
        );

        for (const product of remainingProducts) {
          await verifyInventoryProductState(
            inventoryPage,
            product,
            true
          );
        }

        await verifyCartBadge(
          shoppingCart,
          remainingProducts.length
        );
      }
    );
  }
);

// ======================================================
// CART-005
// ======================================================

// Verify removing all products and restoring an empty cart
test(
  'CART-005 | Remove all products and verify empty cart @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    // Allow additional time for repeated full-cart validations.
    // Preserve all assertions during parallel cross-browser execution.
    test.setTimeout(60_000);

    await inventoryPage.goto();

    await verifyInventoryPage(
      page,
      inventoryPage
    );

    await test.step(
      'Add all six products to the shopping cart',
      async () => {
        await addProducts(
          inventoryPage,
          shoppingCart,
          products
        );

        await shoppingCart.openCart();

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          products
        );
      }
    );

    let remainingProducts = [...products];

    for (const product of products) {
      await test.step(
        `Remove ${product.name} and verify remaining cart`,
        async () => {
          await cartPage.removeProduct(
            product.name
          );

          remainingProducts = remainingProducts.filter(
            (item) => item.id !== product.id
          );

          await expect(
            cartPage.getCartItem(product.name)
          ).toHaveCount(0);

          await expect(page).toHaveURL('/cart.html');

          await verifyCartContents(
            cartPage,
            shoppingCart,
            remainingProducts
          );
        }
      );
    }

    await test.step(
      'Verify the final empty cart state',
      async () => {
        await verifyCartPage(page, cartPage);

        await expect(
          cartPage.cartItems
        ).toHaveCount(0);

        await verifyCartBadge(shoppingCart, 0);
      }
    );

    await test.step(
      'Verify all inventory product buttons are restored',
      async () => {
        await cartPage.continueShopping();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        for (const product of products) {
          await verifyInventoryProductState(
            inventoryPage,
            product,
            false
          );
        }

        await verifyCartBadge(shoppingCart, 0);
      }
    );

    await test.step(
      'Reopen the cart and confirm it remains empty',
      async () => {
        await shoppingCart.openCart();

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          []
        );
      }
    );
  }
);

// ======================================================
// CART-006
// ======================================================

// Verify Continue Shopping navigation and cart persistence
test(
  'CART-006 | Verify Continue Shopping navigation and cart persistence @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    // Allow sufficient time for multi-stage cart persistence validation.
    test.setTimeout(60_000);

    const initialProducts = [
      backpack,
      bikeLight,
    ];

    const additionalProduct = boltTShirt;

    const expectedProducts = [
      ...initialProducts,
      additionalProduct,
    ];

    await inventoryPage.goto();

    await verifyInventoryPage(
      page,
      inventoryPage
    );

    await test.step(
      'Add two products and open the cart',
      async () => {
        await addProducts(
          inventoryPage,
          shoppingCart,
          initialProducts
        );

        await shoppingCart.openCart();

        // Wait for cart UI readiness after navigation or reload.
        await expect(cartPage.pageTitle).toHaveText('Your Cart', {
          timeout: 15_000,
        });

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          initialProducts
        );
      }
    );

    await test.step(
      'Continue shopping and verify cart state persists',
      async () => {
        await cartPage.continueShopping();

        // Wait for inventory UI readiness after navigation.
        await expect(inventoryPage.pageTitle).toHaveText('Products', {
          timeout: 15_000,
        });

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyCartBadge(
          shoppingCart,
          initialProducts.length
        );

        for (const product of initialProducts) {
          await verifyInventoryProductState(
            inventoryPage,
            product,
            true
          );
        }

        await verifyInventoryProductState(
          inventoryPage,
          additionalProduct,
          false
        );
      }
    );

    await test.step(
      'Add another product without losing existing cart items',
      async () => {
        await inventoryPage.addProductToCart(
          additionalProduct.name
        );

        await verifyInventoryProductState(
          inventoryPage,
          additionalProduct,
          true
        );

        await verifyCartBadge(
          shoppingCart,
          expectedProducts.length
        );
      }
    );

    await test.step(
      'Reopen the cart and verify all previous and new items',
      async () => {
        await shoppingCart.openCart();

        // Wait for cart UI readiness after navigation or reload.
        await expect(cartPage.pageTitle).toHaveText('Your Cart', {
          timeout: 15_000,
        });

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          expectedProducts
        );
      }
    );

    await test.step(
      'Verify cart persistence after page reload',
      async () => {
        await page.reload();

        // Wait for cart UI readiness after navigation or reload.
        await expect(cartPage.pageTitle).toHaveText('Your Cart', {
          timeout: 15_000,
        });

        await verifyCartPage(page, cartPage);

        await verifyCartContents(
          cartPage,
          shoppingCart,
          expectedProducts
        );
      }
    );

    await test.step(
      'Verify inventory state after returning from the cart',
      async () => {
        await cartPage.continueShopping();

        // Wait for inventory UI readiness after navigation.
        await expect(inventoryPage.pageTitle).toHaveText('Products', {
          timeout: 15_000,
        });

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyCartBadge(
          shoppingCart,
          expectedProducts.length
        );

        for (const product of products) {
          const isAdded = expectedProducts.some(
            (item) => item.id === product.id
          );

          await verifyInventoryProductState(
            inventoryPage,
            product,
            isAdded
          );
        }
      }
    );
  }
);
