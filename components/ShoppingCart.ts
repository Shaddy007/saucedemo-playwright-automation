import type { Page, Locator } from '@playwright/test';

export class ShoppingCart {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;

    this.cartLink = page.getByTestId(
      'shopping-cart-link'
    );

    this.cartBadge = this.cartLink.getByTestId(
      'shopping-cart-badge'
    );
  }

  // Open the shopping cart page
  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}