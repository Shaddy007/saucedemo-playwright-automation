import { test, expect } from '../../fixtures/testFixtures';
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

// Verify adding a single product from inventory
test('CART-001 | Add a single product to the cart from inventory @smoke @regression',
  async ({ page, inventoryPage, shoppingCart, cartPage }) => {
    await inventoryPage.goto();

    await expect(page).toHaveURL('/inventory.html');

    const productCard = inventoryPage.getProductCard(
      targetProduct.name
    );

    const addButton = inventoryPage.getAddToCartButton(
      productCard
    );

    const removeButton = inventoryPage.getRemoveButton(
      productCard
    );

    await test.step('Verify the initial inventory and cart state', async () => {
      await expect(inventoryPage.pageTitle).toHaveText(
        'Products'
      );

      await expect(productCard).toHaveCount(1);
      await expect(productCard).toBeVisible();

      await expect(shoppingCart.cartLink).toBeVisible();
      await expect(shoppingCart.cartBadge).toHaveCount(0);

      await expect(addButton).toBeVisible();
      await expect(addButton).toBeEnabled();
      await expect(addButton).toHaveText('Add to cart');

      await expect(removeButton).toHaveCount(0);
    });

    await test.step('Add the target product to the cart', async () => {
      await inventoryPage.addProductToCart(
        targetProduct.name
      );

      await expect(removeButton).toBeVisible();
      await expect(removeButton).toBeEnabled();
      await expect(removeButton).toHaveText('Remove');

      await expect(addButton).toHaveCount(0);

      await expect(shoppingCart.cartBadge).toHaveCount(1);
      await expect(shoppingCart.cartBadge).toBeVisible();
      await expect(shoppingCart.cartBadge).toHaveText('1');
    });

    await test.step('Open the shopping cart page', async () => {
      await shoppingCart.openCart();

      await expect(page).toHaveURL('/cart.html');

      await expect(cartPage.pageTitle).toBeVisible();
      await expect(cartPage.pageTitle).toHaveText('Your Cart');
    });

    await test.step('Verify the added product in the cart', async () => {
      await expect(cartPage.cartItems).toHaveCount(1);

      const cartItem = cartPage.getCartItem(
        targetProduct.name
      );

      await expect(cartItem).toHaveCount(1);
      await expect(cartItem).toBeVisible();

      await expect(
        cartPage.getProductName(cartItem)
      ).toHaveText(targetProduct.name);

      await expect(
        cartPage.getProductPrice(cartItem)
      ).toHaveText(`$${targetProduct.price.toFixed(2)}`);

      await expect(
        cartPage.getProductQuantity(cartItem)
      ).toHaveText('1');

      await expect(
        cartPage.getRemoveButton(cartItem)
      ).toBeVisible();

      await expect(shoppingCart.cartBadge).toHaveText('1');

      await expect(
        cartPage.continueShoppingButton
      ).toBeVisible();

      await expect(
        cartPage.checkoutButton
      ).toBeVisible();

      await expect(
        cartPage.checkoutButton
      ).toBeEnabled();
    });
  }
);