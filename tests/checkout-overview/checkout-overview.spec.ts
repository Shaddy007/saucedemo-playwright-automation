import { openCheckoutInformation, fillAndVerifyCustomer } from '../../workflows/checkoutWorkflow';
import { prepareCheckoutCart } from '../../workflows/cartWorkflow';
import { verifyCheckoutOverviewPage, verifyOverviewItems, verifyPaymentAndShipping, verifySubtotal, verifyTaxAndTotal, verifyOrderCompletion } from '../../assertions/checkoutAssertions';
import { verifyInventoryPage, verifyInventoryProductStates } from '../../assertions/inventoryAssertions';
import { verifyCartBadge, verifyCartContents } from '../../assertions/cartAssertions';
import { products, getProductById } from '../../test-data/productData';

import {
  test,
  expect,
} from '../../fixtures/testFixtures';


import {
  calculateOrderTotals,
  formatCurrency,
} from '../../utils/priceCalculator';


// ======================================================
// TEST DATA
// ======================================================

const selectedProducts = [
  getProductById(4),
  getProductById(0),
];

// Calculate expected totals independently of the application UI
const expectedTotals = calculateOrderTotals(
  selectedProducts
);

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
    await prepareCheckoutCart(page, inventoryPage, shoppingCart, cartPage, selectedProducts);

    await test.step(
      'Navigate to checkout information',
      async () => {
        await openCheckoutInformation(page, cartPage, checkoutInformationPage);
      }
    );

    await test.step(
      'Submit valid Faker-generated customer information',
      async () => {
        await fillAndVerifyCustomer(checkoutInformationPage, customerData);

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
          checkoutOverviewPage, expectedTotals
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
          checkoutOverviewPage, expectedTotals
        );
      }
    );

    await test.step(
      'Verify the calculated 8 percent tax and final total',
      async () => {
        await verifyTaxAndTotal(
          checkoutOverviewPage, expectedTotals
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
          checkoutOverviewPage, expectedTotals
        );

        await verifyTaxAndTotal(
          checkoutOverviewPage, expectedTotals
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
