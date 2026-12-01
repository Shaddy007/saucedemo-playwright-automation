import type { Page, Locator } from '@playwright/test';

export class CheckoutCompletePage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly confirmationHeader: Locator;
  readonly confirmationMessage: Locator;
  readonly confirmationImage: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.getByTestId(
      'title'
    );

    this.confirmationHeader = page.getByTestId(
      'complete-header'
    );

    this.confirmationMessage = page.getByTestId(
      'complete-text'
    );

    this.confirmationImage = page.getByTestId(
      'pony-express'
    );

    this.backHomeButton = page.getByTestId(
      'back-to-products'
    );
  }

  // Return to the inventory page after order completion
  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}