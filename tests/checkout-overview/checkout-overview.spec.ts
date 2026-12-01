import type { Page } from '@playwright/test';

import {
  test,
  expect,
} from '../../fixtures/testFixtures';

import type { InventoryPage } from '../../pages/InventoryPage';
import type { CartPage } from '../../pages/CartPage';
import type { ShoppingCart } from '../../components/ShoppingCart';
import type { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import type { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';

import {
  calculateOrderTotals,
  formatCurrency,
} from '../../utils/priceCalculator';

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

// Calculate expected totals independently of the application UI
const expectedTotals = calculateOrderTotals(
  selectedProducts
);

const expectedPaymentInformation = 'SauceCard #31337';

const expectedShippingInformation =
  'Free Pony Express Delivery!';

const expectedConfirmationHeader =
  'Thank you for your order!';

const expectedConfirmationMessage =
  'Your order has been dispatched, and will arrive just as fast as the pony can get there!';

// ======================================================
// REUSABLE ASSERTION HELPERS
// ======================================================

// Verify empty or populated shopping cart badge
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

// Verify inventory page readiness
async function verifyInventoryPage(
  page: Page,
  inventoryPage: InventoryPage
): Promise<void> {
  await expect(page).toHaveURL(
    '/inventory.html'
  );

  await expect(
    inventoryPage.pageTitle
  ).toBeVisible();

  await expect(
    inventoryPage.pageTitle
  ).toHaveText('Products');

  await expect(
    inventoryPage.inventoryItems
  ).toHaveCount(products.length);
}

// Verify inventory product states against expected cart contents
async function verifyInventoryProductStates(
  inventoryPage: InventoryPage,
  expectedProducts: readonly Product[]
): Promise<void> {
  for (const product of products) {
    await test.step(
      `Verify inventory state: ${product.name}`,
      async () => {
        const productCard =
          inventoryPage.getProductCard(
            product.name
          );

        await expect(productCard).toHaveCount(1);
        await expect(productCard).toBeVisible();

        const addButton =
          inventoryPage.getAddToCartButton(
            productCard
          );

        const removeButton =
          inventoryPage.getRemoveButton(
            productCard
          );

        const isAdded = expectedProducts.some(
          (item) => item.id === product.id
        );

        if (isAdded) {
          await expect(removeButton).toBeVisible();
          await expect(removeButton).toBeEnabled();
          await expect(removeButton).toHaveText(
            'Remove'
          );

          await expect(addButton).toHaveCount(0);
        } else {
          await expect(addButton).toBeVisible();
          await expect(addButton).toBeEnabled();
          await expect(addButton).toHaveText(
            'Add to cart'
          );

          await expect(removeButton).toHaveCount(0);
        }
      }
    );
  }
}

// Verify the complete expected shopping cart contents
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
      `Verify cart item: ${product.name}`,
      async () => {
        const cartItem =
          cartPage.getCartItem(product.name);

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

// Verify checkout overview page readiness
async function verifyCheckoutOverviewPage(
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
async function verifyOverviewItems(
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
          `$${product.price.toFixed(2)}`
        );

        await expect(productQuantity).toBeVisible();
        await expect(productQuantity).toHaveText('1');
      }
    );
  }
}

// Verify payment and shipping information
async function verifyPaymentAndShipping(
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
async function verifySubtotal(
  checkoutOverviewPage: CheckoutOverviewPage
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
async function verifyTaxAndTotal(
  checkoutOverviewPage: CheckoutOverviewPage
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
async function verifyOrderCompletion(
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
    checkoutOverviewPage,
    customerData,
  }, testInfo) => {
    await test.step(
      'Open inventory and verify the initial empty cart',
      async () => {
        await inventoryPage.goto();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyCartBadge(
          shoppingCart,
          0
        );
      }
    );

    await test.step(
      'Add selected products to the shopping cart',
      async () => {
        let expectedCount = 0;

        for (const product of selectedProducts) {
          const productCard =
            inventoryPage.getProductCard(
              product.name
            );

          await expect(productCard).toHaveCount(1);
          await expect(productCard).toBeVisible();

          await expect(
            inventoryPage.getAddToCartButton(
              productCard
            )
          ).toBeVisible();

          await inventoryPage.addProductToCart(
            product.name
          );

          expectedCount++;

          await expect(
            inventoryPage.getRemoveButton(
              productCard
            )
          ).toBeVisible();

          await verifyCartBadge(
            shoppingCart,
            expectedCount
          );
        }
      }
    );

    await test.step(
      'Open and validate the shopping cart',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL(
          '/cart.html'
        );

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
      'Navigate to checkout information',
      async () => {
        await cartPage.checkout();

        await expect(page).toHaveURL(
          '/checkout-step-one.html'
        );

        await expect(
          checkoutInformationPage.pageTitle
        ).toHaveText(
          'Checkout: Your Information'
        );

        await expect(
          checkoutInformationPage.errorMessage
        ).toBeHidden();
      }
    );

    await test.step(
      'Submit valid Faker-generated customer information',
      async () => {
        await checkoutInformationPage.fillInformation(
          customerData
        );

        await expect(
          checkoutInformationPage.firstNameInput
        ).toHaveValue(customerData.firstName);

        await expect(
          checkoutInformationPage.lastNameInput
        ).toHaveValue(customerData.lastName);

        await expect(
          checkoutInformationPage.postalCodeInput
        ).toHaveValue(customerData.postalCode);

        await expect(
          checkoutInformationPage.continueButton
        ).toBeEnabled();

        await checkoutInformationPage.continueCheckout();
      }
    );

    await test.step(
      'Verify checkout overview readiness',
      async () => {
        await verifyCheckoutOverviewPage(
          page,
          checkoutOverviewPage
        );

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );

    // Attach independently calculated expected order data
    await testInfo.attach(
      'Expected Order Summary',
      {
        body: JSON.stringify(
          {
            products: selectedProducts.map(
              (product) => ({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
              })
            ),
            taxRatePercent: 8,
            subtotal: formatCurrency(
              expectedTotals.subtotalCents
            ),
            tax: formatCurrency(
              expectedTotals.taxCents
            ),
            total: formatCurrency(
              expectedTotals.totalCents
            ),
          },
          null,
          2
        ),
        contentType: 'application/json',
      }
    );
  }
);

// ======================================================
// CO-001
// ======================================================

// Verify product information on checkout overview
test('CO-001 | Verify checkout overview product information @smoke @regression',
  async ({
    checkoutOverviewPage,
    shoppingCart,
  }) => {
    await test.step(
      'Verify all expected products appear in the order summary',
      async () => {
        await verifyOverviewItems(
          checkoutOverviewPage,
          selectedProducts
        );
      }
    );

    await test.step(
      'Verify total product quantity and cart badge',
      async () => {
        const quantityTexts =
          await checkoutOverviewPage.orderItems
            .getByTestId('item-quantity')
            .allTextContents();

        const totalQuantity = quantityTexts.reduce(
          (total, quantity) =>
            total + Number(quantity.trim()),
          0
        );

        expect(totalQuantity).toBe(
          selectedProducts.length
        );

        await verifyCartBadge(
          shoppingCart,
          totalQuantity
        );
      }
    );
  }
);

// ======================================================
// CO-002
// ======================================================

// Verify payment and shipping information
test('CO-002 | Verify payment and shipping information @regression',
  async ({
    page,
    checkoutOverviewPage,
    shoppingCart,
  }) => {
    await test.step(
      'Validate payment and shipping information',
      async () => {
        await verifyPaymentAndShipping(
          checkoutOverviewPage
        );
      }
    );

    await test.step(
      'Verify the order summary remains available',
      async () => {
        await verifyCheckoutOverviewPage(
          page,
          checkoutOverviewPage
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
// CO-003
// ======================================================

// Verify item subtotal calculation
test('CO-003 | Verify item subtotal calculation @regression',
  async ({
    checkoutOverviewPage,
  }) => {
    await test.step(
      'Verify individual product prices and quantities',
      async () => {
        await verifyOverviewItems(
          checkoutOverviewPage,
          selectedProducts
        );
      }
    );

    await test.step(
      'Compare displayed subtotal with expected subtotal',
      async () => {
        await verifySubtotal(
          checkoutOverviewPage
        );
      }
    );
  }
);

// ======================================================
// CO-004
// ======================================================

// Verify tax and final order total calculation
test('CO-004 | Verify tax and final total calculation @smoke @regression',
  async ({
    checkoutOverviewPage,
  }) => {
    await test.step(
      'Verify expected order items and subtotal',
      async () => {
        await verifyOverviewItems(
          checkoutOverviewPage,
          selectedProducts
        );

        await verifySubtotal(
          checkoutOverviewPage
        );
      }
    );

    await test.step(
      'Verify the calculated 8 percent tax and final total',
      async () => {
        await verifyTaxAndTotal(
          checkoutOverviewPage
        );
      }
    );
  }
);

// ======================================================
// CO-005
// ======================================================

// Verify checkout overview cancellation and cart preservation
test('CO-005 | Cancel checkout overview and verify cart preservation @regression',
  async ({
    page,
    inventoryPage,
    shoppingCart,
    cartPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await test.step(
      'Verify the original order contents before cancellation',
      async () => {
        await verifyOverviewItems(
          checkoutOverviewPage,
          selectedProducts
        );

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );

    await test.step(
      'Cancel checkout from the overview page',
      async () => {
        await checkoutOverviewPage.cancelCheckout();
      }
    );

    await test.step(
      'Verify navigation back to inventory without completing the order',
      async () => {
        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await expect(
          checkoutCompletePage.confirmationHeader
        ).toBeHidden();

        await expect(
          checkoutOverviewPage.finishButton
        ).toBeHidden();

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );

    await test.step(
      'Verify inventory product states remain unchanged',
      async () => {
        await verifyInventoryProductStates(
          inventoryPage,
          selectedProducts
        );
      }
    );

    await test.step(
      'Reopen the shopping cart and verify original products',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL(
          '/cart.html'
        );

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
  }
);

// ======================================================
// CO-006
// ======================================================

// Verify the complete authenticated purchase workflow
test('CO-006 | Complete purchase and verify order confirmation and cart reset @smoke @regression @e2e',
  async ({
    page,
    inventoryPage,
    shoppingCart,
    cartPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await test.step(
      'Validate the complete order summary before purchase',
      async () => {
        await verifyOverviewItems(
          checkoutOverviewPage,
          selectedProducts
        );

        await verifyPaymentAndShipping(
          checkoutOverviewPage
        );

        await verifySubtotal(
          checkoutOverviewPage
        );

        await verifyTaxAndTotal(
          checkoutOverviewPage
        );

        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );
      }
    );

    await test.step(
      'Finish the purchase',
      async () => {
        await checkoutOverviewPage.finishCheckout();
      }
    );

    await test.step(
      'Verify successful order completion',
      async () => {
        await verifyOrderCompletion(
          page,
          checkoutCompletePage
        );

        await expect(
          checkoutOverviewPage.finishButton
        ).toBeHidden();
      }
    );

    await test.step(
      'Verify the shopping cart is cleared after purchase',
      async () => {
        await verifyCartBadge(
          shoppingCart,
          0
        );
      }
    );

    await test.step(
      'Return to inventory using Back Home',
      async () => {
        await checkoutCompletePage.backHome();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await expect(
          checkoutCompletePage.confirmationHeader
        ).toBeHidden();

        await verifyCartBadge(
          shoppingCart,
          0
        );
      }
    );

    await test.step(
      'Verify all inventory Add to cart buttons are restored',
      async () => {
        await verifyInventoryProductStates(
          inventoryPage,
          []
        );
      }
    );

    await test.step(
      'Open the shopping cart and verify it remains empty',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL(
          '/cart.html'
        );

        await expect(
          cartPage.pageTitle
        ).toHaveText('Your Cart');

        await verifyCartContents(
          cartPage,
          shoppingCart,
          []
        );

        await expect(
          cartPage.continueShoppingButton
        ).toBeVisible();

        await expect(
          cartPage.continueShoppingButton
        ).toBeEnabled();
      }
    );

    await test.step(
      'Return to inventory with the restored empty cart',
      async () => {
        await cartPage.continueShopping();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyCartBadge(
          shoppingCart,
          0
        );
      }
    );
  }
);