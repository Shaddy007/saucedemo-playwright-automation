import { formatCurrency, toCents } from '../utils/priceCalculator';
import { test, expect, type Page } from '@playwright/test';
import type { CartPage } from '../pages/CartPage';
import type { ShoppingCart } from '../components/ShoppingCart';
import type { Product } from '../test-data/productData';

// Verify shopping cart badge count
export async function verifyCartBadge(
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

// Verify the shopping cart page
export async function verifyCartPage(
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
export async function verifyCartItem(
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
    formatCurrency(toCents(product.price))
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
export async function verifyCartContents(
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
