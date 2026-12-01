import type { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.getByTestId('title');

    this.cartItems = page.getByTestId(
      'inventory-item'
    );

    this.continueShoppingButton = page.getByTestId(
      'continue-shopping'
    );

    this.checkoutButton = page.getByTestId(
      'checkout'
    );
  }

  // Locate a specific cart item by its exact product name
  getCartItem(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page
        .getByTestId('inventory-item-name')
        .and(this.page.getByText(productName, { exact: true })),
    });
  }

  // Locate the product name within a cart item
  getProductName(cartItem: Locator): Locator {
    return cartItem.getByTestId(
      'inventory-item-name'
    );
  }

  // Locate the product description within a cart item
  getProductDescription(cartItem: Locator): Locator {
    return cartItem.getByTestId(
      'inventory-item-desc'
    );
  }

  // Locate the product price within a cart item
  getProductPrice(cartItem: Locator): Locator {
    return cartItem.getByTestId(
      'inventory-item-price'
    );
  }

  // Locate the product quantity within a cart item
  getProductQuantity(cartItem: Locator): Locator {
    return cartItem.getByTestId(
      'item-quantity'
    );
  }

  // Locate the remove button within a cart item
  getRemoveButton(cartItem: Locator): Locator {
    return cartItem.getByTestId(/^remove-/);
  }

  // Remove a specific product from the cart
  async removeProduct(productName: string): Promise<void> {
    const cartItem = this.getCartItem(productName);

    await this.getRemoveButton(cartItem).click();
  }

  // Return to the inventory page
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  // Proceed to checkout
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}