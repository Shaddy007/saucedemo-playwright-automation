import type { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.inventoryItems = page.getByTestId('inventory-item');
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
}