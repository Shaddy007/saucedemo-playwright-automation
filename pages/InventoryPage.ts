import type { Page, Locator } from '@playwright/test';

// Supported product sorting options
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.inventoryItems = page.getByTestId('inventory-item');

    this.productNames = this.inventoryItems.getByTestId(
      'inventory-item-name'
    );

    this.productPrices = this.inventoryItems.getByTestId(
      'inventory-item-price'
    );

    this.sortDropdown = page.getByTestId(
      'product-sort-container'
    );
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  // Locate a specific product card by its exact name
  getProductCard(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page
        .getByTestId('inventory-item-name')
        .and(this.page.getByText(productName, { exact: true })),
    });
  }

  // Locate the name within a specific product card
  getProductName(productCard: Locator): Locator {
    return productCard.getByTestId('inventory-item-name');
  }

  // Locate the price within a specific product card
  getProductPrice(productCard: Locator): Locator {
    return productCard.getByTestId('inventory-item-price');
  }

  // Locate images within a specific product card
  getProductImage(productCard: Locator): Locator {
    return productCard.locator('img');
  }

  // Select a product sorting option
  async sortProducts(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  // Open product details through the product title link
  async openProductByName(productId: number): Promise<void> {
    await this.page
      .getByTestId(`item-${productId}-title-link`)
      .click();
  }

  // Open product details through the product image link
  async openProductByImage(productId: number): Promise<void> {
    await this.page
      .getByTestId(`item-${productId}-img-link`)
      .click();
  }

  // Locate the add-to-cart button within a product card
  getAddToCartButton(productCard: Locator): Locator {
    return productCard.getByTestId(/^add-to-cart-/);
  }

  // Locate the remove button within a product card
  getRemoveButton(productCard: Locator): Locator {
    return productCard.getByTestId(/^remove-/);
  }

  // Add a specific product to the shopping cart
  async addProductToCart(productName: string): Promise<void> {
    const productCard = this.getProductCard(productName);

    await this.getAddToCartButton(productCard).click();
  }

  // Remove a specific product from the shopping cart
  async removeProductFromCart(productName: string): Promise<void> {
    const productCard = this.getProductCard(productName);

    await this.getRemoveButton(productCard).click();
  }
}