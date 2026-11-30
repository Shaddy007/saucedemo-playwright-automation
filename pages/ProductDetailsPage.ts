import type { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly backToProductsButton: Locator;
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;

  constructor(page: Page) {
    this.page = page;

    this.backToProductsButton = page.getByTestId(
      'back-to-products'
    );

    this.productName = page.getByTestId(
      'inventory-item-name'
    );

    this.productDescription = page.getByTestId(
      'inventory-item-desc'
    );

    this.productPrice = page.getByTestId(
      'inventory-item-price'
    );
  }

  // Locate the product details image
  getProductImage(imageTestId: string): Locator {
    return this.page.getByTestId(imageTestId);
  }

  // Navigate back to the inventory page
  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}