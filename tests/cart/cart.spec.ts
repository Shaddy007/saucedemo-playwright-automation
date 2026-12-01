import type { Page } from '@playwright/test';
import { test, expect } from '../../fixtures/testFixtures';
import type { InventoryPage } from '../../pages/InventoryPage';
import type { CartPage } from '../../pages/CartPage';
import type { ShoppingCart } from '../../components/ShoppingCart';
import productData from '../../test-data/products.json';

const { products } = productData;

type Product = (typeof products)[number];

// ======================================================
// TEST DATA
// ======================================================

// Retrieve a product from centralized test data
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

const backpack = getProductById(4);
const bikeLight = getProductById(0);
const boltTShirt = getProductById(1);

const selectedProducts = [
  backpack,
  bikeLight,
  boltTShirt,
];

// ======================================================
// REUSABLE ASSERTION HELPERS
// ======================================================

// Verify shopping cart badge count
async function verifyCartBadge(
  shoppingCart: ShoppingCart,
  expectedCount: number
): Promise<void> {
  await expect(
    shoppingCart.cartLink
  ).toBeVisible();

  if (expectedCount === 0) {
    await expect(
      shoppingCart.cartBadge
    ).toHaveCount(0);
  } else {
    await expect(
      shoppingCart.cartBadge
    ).toHaveCount(1);

    await expect(
      shoppingCart.cartBadge
    ).toBeVisible();

    await expect(
      shoppingCart.cartBadge
    ).toHaveText(String(expectedCount));
  }
}

// Verify the inventory page
async function verifyInventoryPage(
  page: Page,
  inventoryPage: InventoryPage
): Promise<void> {
  await expect(page).toHaveURL('/inventory.html');

  await expect(
    inventoryPage.pageTitle
  ).toBeVisible();

  await expect(
    inventoryPage.pageTitle
  ).toHaveText('Products');

  await expect(
    inventoryPage.inventoryItems
  ).toHaveCount(products.length);
}

// Verify inventory product button state
async function verifyInventoryProductState(
  inventoryPage: InventoryPage,
  product: Product,
  isAdded: boolean
): Promise<void> {
  const productCard = inventoryPage.getProductCard(
    product.name
  );

  await expect(productCard).toHaveCount(1);
  await expect(productCard).toBeVisible();

  const addButton =
    inventoryPage.getAddToCartButton(productCard);

  const removeButton =
    inventoryPage.getRemoveButton(productCard);

  if (isAdded) {
    await expect(removeButton).toBeVisible();
    await expect(removeButton).toBeEnabled();
    await expect(removeButton).toHaveText('Remove');

    await expect(addButton).toHaveCount(0);
  } else {
    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();
    await expect(addButton).toHaveText('Add to cart');

    await expect(removeButton).toHaveCount(0);
  }
}

// Verify the shopping cart page
async function verifyCartPage(
  page: Page,
  cartPage: CartPage
): Promise<void> {
  await expect(page).toHaveURL('/cart.html');

  await expect(
    cartPage.pageTitle
  ).toBeVisible();

  await expect(
    cartPage.pageTitle
  ).toHaveText('Your Cart');

  await expect(
    cartPage.continueShoppingButton
  ).toBeVisible();

  await expect(
    cartPage.continueShoppingButton
  ).toBeEnabled();
}

// Verify a specific product inside the cart
async function verifyCartItem(
  cartPage: CartPage,
  product: Product
): Promise<void> {
  const cartItem = cartPage.getCartItem(
    product.name
  );

  await expect(cartItem).toHaveCount(1);
  await expect(cartItem).toBeVisible();

  const productName =
    cartPage.getProductName(cartItem);

  const productDescription =
    cartPage.getProductDescription(cartItem);

  const productPrice =
    cartPage.getProductPrice(cartItem);

  const productQuantity =
    cartPage.getProductQuantity(cartItem);

  const removeButton =
    cartPage.getRemoveButton(cartItem);

  // Verify product name
  await expect(productName).toBeVisible();
  await expect(productName).toHaveText(product.name);

  // Verify product description
  await expect(productDescription).toBeVisible();
  await expect(productDescription).toHaveText(
    product.description
  );

  // Verify product price
  await expect(productPrice).toBeVisible();
  await expect(productPrice).toHaveText(
    `$${product.price.toFixed(2)}`
  );

  // Verify product quantity
  await expect(productQuantity).toBeVisible();
  await expect(productQuantity).toHaveText('1');

  // Verify remove button
  await expect(removeButton).toBeVisible();
  await expect(removeButton).toBeEnabled();
  await expect(removeButton).toHaveText('Remove');
}

// Verify the complete expected cart contents
async function verifyCartContents(
  cartPage: CartPage,
  shoppingCart: ShoppingCart,
  expectedProducts: readonly Product[]
): Promise<void> {
  await expect(
    cartPage.cartItems
  ).toHaveCount(expectedProducts.length);

  await verifyCartBadge(
    shoppingCart,
    expectedProducts.length
  );

  for (const product of expectedProducts) {
    await test.step(
      `Verify cart item: ${product.name}`,
      async () => {
        await verifyCartItem(cartPage, product);
      }
    );
  }
}

// Add products and verify incremental cart badge updates
async function addProducts(
  inventoryPage: InventoryPage,
  shoppingCart: ShoppingCart,
  productsToAdd: readonly Product[]
): Promise<void> {
  await verifyCartBadge(shoppingCart, 0);

  let expectedCount = 0;

  for (const product of productsToAdd) {
    await test.step(
      `Add ${product.name} to the cart`,
      async () => {
        await verifyInventoryProductState(
          inventoryPage,
          product,
          false
        );

        await inventoryPage.addProductToCart(
          product.name
        );

        expectedCount++;

        await verifyInventoryProductState(
          inventoryPage,
          product,
          true
        );

        await verifyCartBadge(
          shoppingCart,
          expectedCount
        );
      }
    );
  }
}

// ======================================================
// CART-001
// ======================================================

// Verify adding a single product from inventory
test('CART-001 | Add a single product to the cart from inventory @smoke @regression',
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
test('CART-002 | Add multiple products and verify cart badge @smoke @regression',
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
test('CART-003 | Verify product names, descriptions, prices and quantities @regression',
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
test('CART-004 | Remove a single product from the shopping cart @smoke @regression',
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
test('CART-005 | Remove all products and verify empty cart @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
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
test('CART-006 | Verify Continue Shopping navigation and cart persistence @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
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