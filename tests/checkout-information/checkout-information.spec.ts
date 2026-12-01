import { verifyInventoryPage, verifyInventoryProductStates } from '../../assertions/inventoryAssertions';
import { openCheckoutInformation, fillAndVerifyCustomer } from '../../workflows/checkoutWorkflow';
import { prepareCheckoutCart } from '../../workflows/cartWorkflow';
import { verifyCheckoutInformationPage, verifyCustomerInformation, verifyEmptyForm, verifyValidationError, verifyCheckoutOverview } from '../../assertions/checkoutAssertions';
import { verifyCartBadge, verifyCartContents } from '../../assertions/cartAssertions';
import { products, getProductById } from '../../test-data/productData';

import {
  test,
  expect,
} from '../../fixtures/testFixtures';

import type { CustomerData } from '../../test-data/customerFactory';


// ======================================================
// TEST DATA
// ======================================================

const selectedProducts = [
  getProductById(4),
  getProductById(0),
];

// Define the required-field validation scenario structure
type ValidationScenario = {
  id: string;
  title: string;
  missingField: keyof CustomerData;
  expectedError: string;
};

// Define independent negative validation scenarios
const validationScenarios: readonly ValidationScenario[] = [
  {
    id: 'CI-003',
    title: 'Verify checkout validation without first name',
    missingField: 'firstName',
    expectedError: 'Error: First Name is required',
  },
  {
    id: 'CI-004',
    title: 'Verify checkout validation without last name',
    missingField: 'lastName',
    expectedError: 'Error: Last Name is required',
  },
  {
    id: 'CI-005',
    title: 'Verify checkout validation without postal code',
    missingField: 'postalCode',
    expectedError: 'Error: Postal Code is required',
  },
];

// ======================================================
// COMMON TEST PRECONDITIONS
// ======================================================

test.beforeEach(
  async ({
    page,
    inventoryPage,
    shoppingCart,
    cartPage,
    checkoutInformationPage,
  }) => {
    await prepareCheckoutCart(page, inventoryPage, shoppingCart, cartPage, selectedProducts);

    await test.step(
      'Navigate to the checkout information page',
      async () => {
        await openCheckoutInformation(page, cartPage, checkoutInformationPage);

        await verifyEmptyForm(
          checkoutInformationPage
        );

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );
  }
);

// ======================================================
// CI-001
// ======================================================

// Verify checkout with valid dynamically generated information
test('CI-001 | Submit valid checkout information using Faker.js @smoke @regression',
  async ({
    page,
    checkoutInformationPage,
    shoppingCart,
    customerData,
  }) => {
    await test.step(
      'Verify generated customer data',
      async () => {
        expect(
          customerData.firstName.trim()
        ).not.toBe('');

        expect(
          customerData.lastName.trim()
        ).not.toBe('');

        expect(
          customerData.postalCode
        ).toMatch(/^\d{5}$/);
      }
    );

    await test.step(
      'Fill checkout information with valid customer data',
      async () => {
        await fillAndVerifyCustomer(checkoutInformationPage, customerData);

        await expect(
          checkoutInformationPage.errorMessage
        ).toBeHidden();
      }
    );

    await test.step(
      'Submit checkout information',
      async () => {
        await checkoutInformationPage.continueCheckout();
      }
    );

    await test.step(
      'Verify successful navigation to checkout overview',
      async () => {
        await verifyCheckoutOverview(
          page,
          shoppingCart, selectedProducts.length
        );
      }
    );
  }
);

// ======================================================
// CI-002
// ======================================================

// Verify empty form validation, error dismissal, and recovery
test('CI-002 | Submit empty checkout form and dismiss validation error @negative @regression',
  async ({
    page,
    checkoutInformationPage,
    shoppingCart,
    customerData,
  }) => {
    await test.step(
      'Submit the checkout form without information',
      async () => {
        await verifyEmptyForm(
          checkoutInformationPage
        );

        await checkoutInformationPage.continueCheckout();
      }
    );

    await test.step(
      'Verify the first required-field validation error',
      async () => {
        await verifyValidationError(
          page,
          checkoutInformationPage,
          'Error: First Name is required'
        );

        await verifyCustomerInformation(
          checkoutInformationPage,
          {
            firstName: '',
            lastName: '',
            postalCode: '',
          }
        );

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );

    await test.step(
      'Dismiss the validation error',
      async () => {
        await expect(
          checkoutInformationPage.errorCloseButton
        ).toBeVisible();

        await expect(
          checkoutInformationPage.errorCloseButton
        ).toBeEnabled();

        await checkoutInformationPage.dismissError();

        await expect(
          checkoutInformationPage.errorMessage
        ).toBeHidden();

        await expect(
          checkoutInformationPage.errorCloseButton
        ).toBeHidden();

        await verifyCheckoutInformationPage(
          page,
          checkoutInformationPage
        );

        await verifyEmptyForm(
          checkoutInformationPage
        );
      }
    );

    await test.step(
      'Correct the form using valid customer data',
      async () => {
        await fillAndVerifyCustomer(checkoutInformationPage, customerData);
      }
    );

    await test.step(
      'Verify successful recovery after validation error',
      async () => {
        await checkoutInformationPage.continueCheckout();

        await verifyCheckoutOverview(
          page,
          shoppingCart, selectedProducts.length
        );
      }
    );
  }
);

// ======================================================
// CI-003, CI-004, CI-005
// ======================================================

// Register independent required-field validation tests
for (const scenario of validationScenarios) {
  test(
    `${scenario.id} | ${scenario.title} @negative @regression`,
    async ({
      page,
      checkoutInformationPage,
      shoppingCart,
      customerData,
    }, testInfo) => {
      // Create invalid data without modifying the original data
      const invalidCustomer: CustomerData = {
        ...customerData,
        [scenario.missingField]: '',
      };

      await testInfo.attach('Submitted Invalid Customer Data', {
        body: JSON.stringify(
          invalidCustomer,
          null,
          2
        ),
        contentType: 'application/json',
      });

      await test.step(
        `Fill checkout form without ${scenario.missingField}`,
        async () => {
          await fillAndVerifyCustomer(checkoutInformationPage, invalidCustomer);

          await expect(
            checkoutInformationPage.errorMessage
          ).toBeHidden();
        }
      );

      await test.step(
        'Submit invalid checkout information',
        async () => {
          await checkoutInformationPage.continueCheckout();
        }
      );

      await test.step(
        `Verify expected error: ${scenario.expectedError}`,
        async () => {
          await verifyValidationError(
            page,
            checkoutInformationPage,
            scenario.expectedError
          );
        }
      );

      await test.step(
        'Verify entered information and cart state are preserved',
        async () => {
          await verifyCustomerInformation(
            checkoutInformationPage,
            invalidCustomer
          );

          await verifyCartBadge(
            shoppingCart,
            selectedProducts.length
          );
        }
      );

      await test.step(
        'Correct the missing required field',
        async () => {
          await fillAndVerifyCustomer(checkoutInformationPage, customerData);
        }
      );

      await test.step(
        'Verify checkout succeeds after correcting information',
        async () => {
          await checkoutInformationPage.continueCheckout();

          await verifyCheckoutOverview(
            page,
            shoppingCart, selectedProducts.length
          );
        }
      );
    }
  );
}

// ======================================================
// CI-006
// ======================================================

// Verify checkout cancellation and cart persistence
test('CI-006 | Cancel checkout and verify cart persistence @regression',
  async ({
    page,
    checkoutInformationPage,
    shoppingCart,
    cartPage,
    inventoryPage,
    customerData,
  }) => {
    await test.step(
      'Enter customer information before cancellation',
      async () => {
        await fillAndVerifyCustomer(checkoutInformationPage, customerData);

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );

    await test.step(
      'Cancel checkout information submission',
      async () => {
        await checkoutInformationPage.cancelCheckout();
      }
    );

    await test.step(
      'Verify navigation back to the shopping cart',
      async () => {
        await expect(page).toHaveURL('/cart.html');

        await expect(
          cartPage.pageTitle
        ).toBeVisible();

        await expect(
          cartPage.pageTitle
        ).toHaveText('Your Cart');
      }
    );

    await test.step(
      'Verify all original cart products are preserved',
      async () => {
        await verifyCartContents(
          cartPage,
          shoppingCart,
          selectedProducts
        );

        await expect(
          cartPage.checkoutButton
        ).toBeVisible();

        await expect(
          cartPage.checkoutButton
        ).toBeEnabled();

        await expect(
          cartPage.continueShoppingButton
        ).toBeVisible();

        await expect(
          cartPage.continueShoppingButton
        ).toBeEnabled();
      }
    );

    await test.step(
      'Verify inventory product states after cancellation',
      async () => {
        await cartPage.continueShopping();
        await verifyInventoryPage(page, inventoryPage);

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );

        await verifyInventoryProductStates(inventoryPage, selectedProducts);
      }
    );

    await test.step(
      'Verify checkout can be started again',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL('/cart.html');

        await verifyCartContents(
          cartPage,
          shoppingCart,
          selectedProducts
        );

        await cartPage.checkout();

        await verifyCheckoutInformationPage(
          page,
          checkoutInformationPage
        );

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );
  }
);
