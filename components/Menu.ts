import type { Page, Locator } from '@playwright/test';

export class Menu {
  readonly menuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', {
      name: 'Open Menu',
      exact: true,
    });

    this.closeMenuButton = page.getByRole('button', {
      name: 'Close Menu',
      exact: true,
    });

    this.allItemsLink = page.getByTestId(
      'inventory-sidebar-link'
    );

    this.aboutLink = page.getByTestId(
      'about-sidebar-link'
    );

    this.logoutLink = page.getByTestId(
      'logout-sidebar-link'
    );

    this.resetAppStateLink = page.getByTestId(
      'reset-sidebar-link'
    );
  }

  // Open the application menu
  async open(): Promise<void> {
    await this.menuButton.click();
  }

  // Close the application menu
  async close(): Promise<void> {
    await this.closeMenuButton.click();
  }

  // Navigate to the complete inventory
  async goToAllItems(): Promise<void> {
    await this.open();
    await this.allItemsLink.click();
  }

  // Navigate to the Sauce Labs website
  async goToAbout(): Promise<void> {
    await this.open();
    await this.aboutLink.click();
  }

  // Reset the application shopping cart state
  async resetAppState(): Promise<void> {
    await this.open();
    await this.resetAppStateLink.click();
  }

  // Log out the current user
  async logout(): Promise<void> {
    await this.open();
    await this.logoutLink.click();
  }
}