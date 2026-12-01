import { expect, type Page } from '@playwright/test';
import type { CartPage } from '../pages/CartPage';
import type { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import type { CustomerData } from '../test-data/customerFactory';
import { verifyCheckoutInformationPage, verifyCustomerInformation } from '../assertions/checkoutAssertions';

export async function openCheckoutInformation(
  page: Page,
  cartPage: CartPage,
  checkoutInformationPage: CheckoutInformationPage
): Promise<void> {
  await cartPage.checkout();
  await verifyCheckoutInformationPage(page, checkoutInformationPage);
  await expect(checkoutInformationPage.errorMessage).toBeHidden();
}

export async function fillAndVerifyCustomer(
  checkoutInformationPage: CheckoutInformationPage,
  customer: CustomerData
): Promise<void> {
  await checkoutInformationPage.fillInformation(customer);
  await verifyCustomerInformation(checkoutInformationPage, customer);
}
