import type { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartList: Locator;
  readonly orderItems: Locator;
  readonly paymentInfoLabel: Locator;
  readonly paymentInfoValue: Locator;
  readonly shippingInfoLabel: Locator;
  readonly shippingInfoValue: Locator;
  readonly priceTotalLabel: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.getByTestId('title');

    this.cartList = page.getByTestId(
      'cart-list'
    );

    this.orderItems = this.cartList.getByTestId(
      'inventory-item'
    );

    this.paymentInfoLabel = page.getByTestId(
      'payment-info-label'
    );

    this.paymentInfoValue = page.getByTestId(
      'payment-info-value'
    );

    this.shippingInfoLabel = page.getByTestId(
      'shipping-info-label'
    );

    this.shippingInfoValue = page.getByTestId(
      'shipping-info-value'
    );

    this.priceTotalLabel = page.getByTestId(
      'total-info-label'
    );

    this.subtotalLabel = page.getByTestId(
      'subtotal-label'
    );

    this.taxLabel = page.getByTestId(
      'tax-label'
    );

    this.totalLabel = page.getByTestId(
      'total-label'
    );

    this.cancelButton = page.getByTestId(
      'cancel'
    );

    this.finishButton = page.getByTestId(
      'finish'
    );
  }

  // Locate an order item by its exact product name
  getOrderItem(productName: string): Locator {
    return this.orderItems.filter({
      has: this.page
        .getByTestId('inventory-item-name')
        .and(
          this.page.getByText(
            productName,
            { exact: true }
          )
        ),
    });
  }

  // Locate the product name within an order item
  getProductName(orderItem: Locator): Locator {
    return orderItem.getByTestId(
      'inventory-item-name'
    );
  }

  // Locate the product description within an order item
  getProductDescription(orderItem: Locator): Locator {
    return orderItem.getByTestId(
      'inventory-item-desc'
    );
  }

  // Locate the product price within an order item
  getProductPrice(orderItem: Locator): Locator {
    return orderItem.getByTestId(
      'inventory-item-price'
    );
  }

  // Locate the product quantity within an order item
  getProductQuantity(orderItem: Locator): Locator {
    return orderItem.getByTestId(
      'item-quantity'
    );
  }

  // Cancel checkout and return to inventory
  async cancelCheckout(): Promise<void> {
    await this.cancelButton.click();
  }

  // Complete the purchase
  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }
}