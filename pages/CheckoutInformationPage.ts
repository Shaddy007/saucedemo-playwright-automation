import type { Page, Locator } from '@playwright/test';
import type { CustomerData } from '../test-data/customerFactory';

export class CheckoutInformationPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly errorCloseButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.getByTestId('title');

    this.firstNameInput = page.getByTestId(
      'firstName'
    );

    this.lastNameInput = page.getByTestId(
      'lastName'
    );

    this.postalCodeInput = page.getByTestId(
      'postalCode'
    );

    this.continueButton = page.getByTestId(
      'continue'
    );

    this.cancelButton = page.getByTestId(
      'cancel'
    );

    this.errorMessage = page.getByTestId(
      'error'
    );

    this.errorCloseButton = page.getByTestId(
      'error-button'
    );
  }

  // Fill the first name field
  async fillFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  // Fill the last name field
  async fillLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  // Fill the postal code field
  async fillPostalCode(postalCode: string): Promise<void> {
    await this.postalCodeInput.fill(postalCode);
  }

  // Fill all checkout information fields
  async fillInformation(
    customer: CustomerData
  ): Promise<void> {
    await this.fillFirstName(customer.firstName);
    await this.fillLastName(customer.lastName);
    await this.fillPostalCode(customer.postalCode);
  }

  // Submit checkout information
  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  // Cancel checkout and return to the cart
  async cancelCheckout(): Promise<void> {
    await this.cancelButton.click();
  }

  // Dismiss the displayed validation error
  async dismissError(): Promise<void> {
    await this.errorCloseButton.click();
  }
}