import type { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.backToProductsButton = page.getByTestId(
      'back-to-products'
    );
  }

  // Navigate back to the inventory page
  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}