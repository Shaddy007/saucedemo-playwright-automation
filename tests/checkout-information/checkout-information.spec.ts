import type { Page } from '@playwright/test';

import {
  test,
  expect,
} from '../../fixtures/testFixtures';

import type { CartPage } from '../../pages/CartPage';
import type { ShoppingCart } from '../../components/ShoppingCart';
import type { CheckoutInformationPage } from '../../pages/CheckoutInformationPage';
import type { CustomerData } from '../../test-data/customerFactory';

import productData from '../../test-data/products.json';

const { products } = productData;

type Product = (typeof products)[number];

// ======================================================
// TEST DATA
// ======================================================

// Retrieve a product from centralized test data
function getProductById(productId: number): Product {
  const product = products.find(
    (item) => item.id === productId
  );

  if (!product) {
    throw new Error(
      `Product with ID ${productId} was not found`
    );
  }

  return product;
}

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
// REUSABLE ASSERTION HELPERS
// ======================================================

// Verify the shopping cart badge
async function verifyCartBadge(
  shoppingCart: ShoppingCart,
  expectedCount: number
): Promise<void> {
  await expect(
    shoppingCart.cartLink
  ).toBeVisible();

  if (expectedCount === 0) {
    await expect(
      shoppingCart.cartBadge
    ).toHaveCount(0);
  } else {
    await expect(
      shoppingCart.cartBadge
    ).toHaveCount(1);

    await expect(
      shoppingCart.cartBadge
    ).toBeVisible();

    await expect(
      shoppingCart.cartBadge
    ).toHaveText(String(expectedCount));
  }
}

// Verify expected cart contents
async function verifyCartContents(
  cartPage: CartPage,
  shoppingCart: ShoppingCart,
  expectedProducts: readonly Product[]
): Promise<void> {
  await expect(
    cartPage.cartItems
  ).toHaveCount(expectedProducts.length);

  await verifyCartBadge(
    shoppingCart,
    expectedProducts.length
  );

  for (const product of expectedProducts) {
    await test.step(
      `Verify cart product: ${product.name}`,
      async () => {
        const cartItem = cartPage.getCartItem(
          product.name
        );

        await expect(cartItem).toHaveCount(1);
        await expect(cartItem).toBeVisible();

        await expect(
          cartPage.getProductName(cartItem)
        ).toHaveText(product.name);

        await expect(
          cartPage.getProductDescription(cartItem)
        ).toHaveText(product.description);

        await expect(
          cartPage.getProductPrice(cartItem)
        ).toHaveText(
          `$${product.price.toFixed(2)}`
        );

        await expect(
          cartPage.getProductQuantity(cartItem)
        ).toHaveText('1');
      }
    );
  }
}

// Verify checkout information page readiness
async function verifyCheckoutInformationPage(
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
async function verifyCustomerInformation(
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
async function verifyEmptyForm(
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
async function verifyValidationError(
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
async function verifyCheckoutOverview(
  page: Page,
  shoppingCart: ShoppingCart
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
    selectedProducts.length
  );

  await expect(
    page.getByTestId('error')
  ).toBeHidden();
}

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
    await test.step(
      'Open inventory and verify the initial empty cart',
      async () => {
        await inventoryPage.goto();

        await expect(page).toHaveURL(
          '/inventory.html'
        );

        await expect(
          inventoryPage.pageTitle
        ).toHaveText('Products');

        await expect(
          inventoryPage.inventoryItems
        ).toHaveCount(products.length);

        await verifyCartBadge(shoppingCart, 0);
      }
    );

    await test.step(
      'Add the required products to the cart',
      async () => {
        let expectedCount = 0;

        for (const product of selectedProducts) {
          const productCard =
            inventoryPage.getProductCard(
              product.name
            );

          await expect(productCard).toHaveCount(1);

          await expect(
            inventoryPage.getAddToCartButton(productCard)
          ).toBeVisible();

          await inventoryPage.addProductToCart(
            product.name
          );

          expectedCount++;

          await expect(
            inventoryPage.getRemoveButton(productCard)
          ).toBeVisible();

          await verifyCartBadge(
            shoppingCart,
            expectedCount
          );
        }
      }
    );

    await test.step(
      'Open the cart and verify checkout preconditions',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL('/cart.html');

        await expect(
          cartPage.pageTitle
        ).toHaveText('Your Cart');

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
      }
    );

    await test.step(
      'Navigate to the checkout information page',
      async () => {
        await cartPage.checkout();

        await verifyCheckoutInformationPage(
          page,
          checkoutInformationPage
        );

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
        await checkoutInformationPage.fillInformation(
          customerData
        );

        await verifyCustomerInformation(
          checkoutInformationPage,
          customerData
        );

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
          shoppingCart
        );
      }
    );
  }
);

// ======================================================
// CI-002
// ======================================================

// Verify empty form validation, error dismissal, and recovery
test('CI-002 | Submit empty checkout form and dismiss validation error @regression',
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
        await checkoutInformationPage.fillInformation(
          customerData
        );

        await verifyCustomerInformation(
          checkoutInformationPage,
          customerData
        );
      }
    );

    await test.step(
      'Verify successful recovery after validation error',
      async () => {
        await checkoutInformationPage.continueCheckout();

        await verifyCheckoutOverview(
          page,
          shoppingCart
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
    `${scenario.id} | ${scenario.title} @regression`,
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
          await checkoutInformationPage.fillInformation(
            invalidCustomer
          );

          await verifyCustomerInformation(
            checkoutInformationPage,
            invalidCustomer
          );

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
          await checkoutInformationPage.fillInformation(
            customerData
          );

          await verifyCustomerInformation(
            checkoutInformationPage,
            customerData
          );
        }
      );

      await test.step(
        'Verify checkout succeeds after correcting information',
        async () => {
          await checkoutInformationPage.continueCheckout();

          await verifyCheckoutOverview(
            page,
            shoppingCart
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
        await checkoutInformationPage.fillInformation(
          customerData
        );

        await verifyCustomerInformation(
          checkoutInformationPage,
          customerData
        );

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

        await expect(page).toHaveURL(
          '/inventory.html'
        );

        await expect(
          inventoryPage.pageTitle
        ).toHaveText('Products');

        await expect(
          inventoryPage.inventoryItems
        ).toHaveCount(products.length);

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );

        for (const product of products) {
          const productCard =
            inventoryPage.getProductCard(
              product.name
            );

          const isAdded = selectedProducts.some(
            (item) => item.id === product.id
          );

          await expect(productCard).toHaveCount(1);

          if (isAdded) {
            await expect(
              inventoryPage.getRemoveButton(productCard)
            ).toBeVisible();

            await expect(
              inventoryPage.getAddToCartButton(productCard)
            ).toHaveCount(0);
          } else {
            await expect(
              inventoryPage.getAddToCartButton(productCard)
            ).toBeVisible();

            await expect(
              inventoryPage.getRemoveButton(productCard)
            ).toHaveCount(0);
          }
        }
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