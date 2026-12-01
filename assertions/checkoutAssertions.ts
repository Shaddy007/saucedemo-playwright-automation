import { test, expect, type Page } from '@playwright/test';
import type { ShoppingCart } from '../components/ShoppingCart';
import type { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import type { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import type { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import type { CustomerData } from '../test-data/customerFactory';
import type { Product } from '../test-data/productData';
import { toCents, formatCurrency, type OrderTotals } from '../utils/priceCalculator';
import { verifyCartBadge } from './cartAssertions';

const expectedPaymentInformation = 'SauceCard #31337';
const expectedShippingInformation =
  'Free Pony Express Delivery!';
const expectedConfirmationHeader =
  'Thank you for your order!';
const expectedConfirmationMessage =
  'Your order has been dispatched, and will arrive just as fast as the pony can get there!';

// Verify checkout information page readiness
export async function verifyCheckoutInformationPage(
  page: Page,
  checkoutInformationPage: CheckoutInformationPage
): Promise<void> {
  await expect(page).toHaveURL(
    '/checkout-step-one.html'
  );

  await expect(
    checkoutInformationPage.pageTitle
  ).toBeVisible();

  await expect(
    checkoutInformationPage.pageTitle
  ).toHaveText('Checkout: Your Information');

  const inputFields = [
    checkoutInformationPage.firstNameInput,
    checkoutInformationPage.lastNameInput,
    checkoutInformationPage.postalCodeInput,
  ];

  for (const inputField of inputFields) {
    await expect(inputField).toHaveCount(1);
    await expect(inputField).toBeVisible();
    await expect(inputField).toBeEnabled();
    await expect(inputField).toBeEditable();
  }

  await expect(
    checkoutInformationPage.continueButton
  ).toBeVisible();

  await expect(
    checkoutInformationPage.continueButton
  ).toBeEnabled();

  await expect(
    checkoutInformationPage.cancelButton
  ).toBeVisible();

  await expect(
    checkoutInformationPage.cancelButton
  ).toBeEnabled();
}

// Verify the displayed checkout field values
export async function verifyCustomerInformation(
  checkoutInformationPage: CheckoutInformationPage,
  customer: CustomerData
): Promise<void> {
  await expect(
    checkoutInformationPage.firstNameInput
  ).toHaveValue(customer.firstName);

  await expect(
    checkoutInformationPage.lastNameInput
  ).toHaveValue(customer.lastName);

  await expect(
    checkoutInformationPage.postalCodeInput
  ).toHaveValue(customer.postalCode);
}

// Verify the initial empty checkout form
export async function verifyEmptyForm(
  checkoutInformationPage: CheckoutInformationPage
): Promise<void> {
  await verifyCustomerInformation(
    checkoutInformationPage,
    {
      firstName: '',
      lastName: '',
      postalCode: '',
    }
  );

  await expect(
    checkoutInformationPage.errorMessage
  ).toBeHidden();
}

// Verify that invalid information blocks checkout progression
export async function verifyValidationError(
  page: Page,
  checkoutInformationPage: CheckoutInformationPage,
  expectedError: string
): Promise<void> {
  await expect(
    checkoutInformationPage.errorMessage
  ).toBeVisible();

  await expect(
    checkoutInformationPage.errorMessage
  ).toHaveText(expectedError);

  await verifyCheckoutInformationPage(
    page,
    checkoutInformationPage
  );
}

// Verify successful navigation to checkout overview
export async function verifyCheckoutOverview(
  page: Page,
  shoppingCart: ShoppingCart,
  expectedCount: number
): Promise<void> {
  await expect(page).toHaveURL(
    '/checkout-step-two.html'
  );

  const pageTitle = page.getByTestId('title');

  await expect(pageTitle).toBeVisible();

  await expect(pageTitle).toHaveText(
    'Checkout: Overview'
  );

  await verifyCartBadge(
    shoppingCart,
    expectedCount
  );

  await expect(
    page.getByTestId('error')
  ).toBeHidden();
}

// Verify checkout overview page readiness
export async function verifyCheckoutOverviewPage(
  page: Page,
  checkoutOverviewPage: CheckoutOverviewPage
): Promise<void> {
  await expect(page).toHaveURL(
    '/checkout-step-two.html'
  );

  await expect(
    checkoutOverviewPage.pageTitle
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.pageTitle
  ).toHaveText('Checkout: Overview');

  await expect(
    checkoutOverviewPage.cartList
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.cancelButton
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.cancelButton
  ).toBeEnabled();

  await expect(
    checkoutOverviewPage.cancelButton
  ).toHaveText('Cancel');

  await expect(
    checkoutOverviewPage.finishButton
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.finishButton
  ).toBeEnabled();

  await expect(
    checkoutOverviewPage.finishButton
  ).toHaveText('Finish');
}

// Verify each order item against centralized product data
export async function verifyOverviewItems(
  checkoutOverviewPage: CheckoutOverviewPage,
  expectedProducts: readonly Product[]
): Promise<void> {
  await expect(
    checkoutOverviewPage.orderItems
  ).toHaveCount(expectedProducts.length);

  for (const product of expectedProducts) {
    await test.step(
      `Verify overview product: ${product.name}`,
      async () => {
        const orderItem =
          checkoutOverviewPage.getOrderItem(
            product.name
          );

        await expect(orderItem).toHaveCount(1);
        await expect(orderItem).toBeVisible();

        const productName =
          checkoutOverviewPage.getProductName(
            orderItem
          );

        const productDescription =
          checkoutOverviewPage.getProductDescription(
            orderItem
          );

        const productPrice =
          checkoutOverviewPage.getProductPrice(
            orderItem
          );

        const productQuantity =
          checkoutOverviewPage.getProductQuantity(
            orderItem
          );

        await expect(productName).toBeVisible();
        await expect(productName).toHaveText(
          product.name
        );

        await expect(productDescription).toBeVisible();
        await expect(productDescription).toHaveText(
          product.description
        );

        await expect(productPrice).toBeVisible();
        await expect(productPrice).toHaveText(
          formatCurrency(toCents(product.price))
        );

        await expect(productQuantity).toBeVisible();
        await expect(productQuantity).toHaveText('1');
      }
    );
  }
}

// Verify payment and shipping information
export async function verifyPaymentAndShipping(
  checkoutOverviewPage: CheckoutOverviewPage
): Promise<void> {
  await expect(
    checkoutOverviewPage.paymentInfoLabel
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.paymentInfoLabel
  ).toHaveText('Payment Information:');

  await expect(
    checkoutOverviewPage.paymentInfoValue
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.paymentInfoValue
  ).toHaveText(expectedPaymentInformation);

  await expect(
    checkoutOverviewPage.shippingInfoLabel
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.shippingInfoLabel
  ).toHaveText('Shipping Information:');

  await expect(
    checkoutOverviewPage.shippingInfoValue
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.shippingInfoValue
  ).toHaveText(expectedShippingInformation);
}

// Verify independently calculated subtotal
export async function verifySubtotal(
  checkoutOverviewPage: CheckoutOverviewPage,
  expectedTotals: OrderTotals
): Promise<void> {
  await expect(
    checkoutOverviewPage.priceTotalLabel
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.priceTotalLabel
  ).toHaveText('Price Total');

  await expect(
    checkoutOverviewPage.subtotalLabel
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.subtotalLabel
  ).toHaveText(
    `Item total: ${formatCurrency(
      expectedTotals.subtotalCents
    )}`
  );
}

// Verify independently calculated tax and final total
export async function verifyTaxAndTotal(
  checkoutOverviewPage: CheckoutOverviewPage,
  expectedTotals: OrderTotals
): Promise<void> {
  await expect(
    checkoutOverviewPage.taxLabel
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.taxLabel
  ).toHaveText(
    `Tax: ${formatCurrency(
      expectedTotals.taxCents
    )}`
  );

  await expect(
    checkoutOverviewPage.totalLabel
  ).toBeVisible();

  await expect(
    checkoutOverviewPage.totalLabel
  ).toHaveText(
    `Total: ${formatCurrency(
      expectedTotals.totalCents
    )}`
  );
}

// Verify successful order confirmation
export async function verifyOrderCompletion(
  page: Page,
  checkoutCompletePage: CheckoutCompletePage
): Promise<void> {
  await expect(page).toHaveURL(
    '/checkout-complete.html'
  );

  await expect(
    checkoutCompletePage.pageTitle
  ).toBeVisible();

  await expect(
    checkoutCompletePage.pageTitle
  ).toHaveText('Checkout: Complete!');

  await expect(
    checkoutCompletePage.confirmationHeader
  ).toBeVisible();

  await expect(
    checkoutCompletePage.confirmationHeader
  ).toHaveText(expectedConfirmationHeader);

  await expect(
    checkoutCompletePage.confirmationMessage
  ).toBeVisible();

  await expect(
    checkoutCompletePage.confirmationMessage
  ).toHaveText(expectedConfirmationMessage);

  await expect(
    checkoutCompletePage.confirmationImage
  ).toHaveCount(1);

  await expect(
    checkoutCompletePage.confirmationImage
  ).toBeVisible();

  // Verify successful confirmation image loading
  await expect.poll(
    async () => {
      return checkoutCompletePage.confirmationImage.evaluate(
        (element) => {
          const image = element as HTMLImageElement;

          return (
            image.complete &&
            image.naturalWidth > 0 &&
            image.naturalHeight > 0
          );
        }
      );
    },
    {
      message:
        'Order confirmation image should load successfully',
    }
  ).toBe(true);

  await expect(
    checkoutCompletePage.backHomeButton
  ).toBeVisible();

  await expect(
    checkoutCompletePage.backHomeButton
  ).toBeEnabled();

  await expect(
    checkoutCompletePage.backHomeButton
  ).toHaveText('Back Home');
}
