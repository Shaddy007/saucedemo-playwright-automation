import type { Page, Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly backToProductsButton: Locator;
  readonly productName: Locator;
  readonly productDescription: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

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

    this.addToCartButton = page.getByTestId(
      'add-to-cart'
    );

    this.removeButton = page.getByTestId(
      'remove'
    );

    this.cartLink = page.getByTestId(
      'shopping-cart-link'
    );

    this.cartBadge = this.cartLink.getByTestId(
      'shopping-cart-badge'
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

  // Add the current product to the cart
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  // Remove the current product from the cart
  async removeFromCart(): Promise<void> {
    await this.removeButton.click();
  }
}