import type { Page, Locator } from '@playwright/test';

export class Menu {
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.menuButton = page.getByRole('button', {
      name: 'Open Menu',
      exact: true,
    });

    this.logoutLink = page.getByTestId('logout-sidebar-link');
  }

  async open(): Promise<void> {
    await this.menuButton.click();
  }

  async logout(): Promise<void> {
    await this.open();
    await this.logoutLink.click();
  }
}