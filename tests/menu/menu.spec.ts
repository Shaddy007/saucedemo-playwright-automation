import { addProducts } from '../../workflows/cartWorkflow';
import { verifyInventoryPage, verifyInventoryProductStates } from '../../assertions/inventoryAssertions';
import { verifyCartBadge, verifyCartContents } from '../../assertions/cartAssertions';
import { products, getProductById } from '../../test-data/productData';

import {
  test,
  expect,
} from '../../fixtures/testFixtures';

import type { Menu } from '../../components/Menu';


// ======================================================
// TEST DATA
// ======================================================

const selectedProducts = [
  getProductById(4),
  getProductById(0),
];

const expectedAboutUrl = 'https://saucelabs.com/';

const unauthorizedInventoryError =
  "Epic sadface: You can only access '/inventory.html' when you are logged in.";

// ======================================================
// REUSABLE ASSERTION HELPERS
// ======================================================

async function verifyMenuOptions(
  menu: Menu
): Promise<void> {
  const options = [
    {
      locator: menu.allItemsLink,
      text: 'All Items',
    },
    {
      locator: menu.aboutLink,
      text: 'About',
    },
    {
      locator: menu.logoutLink,
      text: 'Logout',
    },
    {
      locator: menu.resetAppStateLink,
      text: 'Reset App State',
    },
  ];

  for (const option of options) {
    await expect(option.locator).toHaveCount(1);
    await expect(option.locator).toBeVisible();
    await expect(option.locator).toBeEnabled();
    await expect(option.locator).toHaveText(
      option.text
    );
  }

  await expect(
    menu.closeMenuButton
  ).toBeVisible();

  await expect(
    menu.closeMenuButton
  ).toBeEnabled();
}

async function verifyMenuClosed(
  menu: Menu
): Promise<void> {
  await expect(menu.allItemsLink).toBeHidden();
  await expect(menu.aboutLink).toBeHidden();
  await expect(menu.logoutLink).toBeHidden();
  await expect(menu.resetAppStateLink).toBeHidden();
  await expect(menu.closeMenuButton).toBeHidden();

  await expect(menu.menuButton).toBeVisible();
  await expect(menu.menuButton).toBeEnabled();
}

// ======================================================
// COMMON TEST PRECONDITIONS
// ======================================================

test.beforeEach(
  async ({
    page,
    inventoryPage,
    shoppingCart,
    menu,
  }) => {
    await test.step(
      'Open authenticated inventory and verify initial state',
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

        await verifyMenuClosed(menu);
      }
    );
  }
);

// ======================================================
// MENU-001
// ======================================================

test('MENU-001 | Verify menu opening closing and available options @smoke @regression',
  async ({
    page,
    menu,
    inventoryPage,
  }) => {
    await test.step(
      'Open the application menu',
      async () => {
        await menu.open();
        await verifyMenuOptions(menu);
      }
    );

    await test.step(
      'Close the application menu',
      async () => {
        await menu.close();
        await verifyMenuClosed(menu);
      }
    );

    await test.step(
      'Verify inventory remains available',
      async () => {
        await verifyInventoryPage(
          page,
          inventoryPage
        );
      }
    );

    await test.step(
      'Reopen the menu and verify all options',
      async () => {
        await menu.open();
        await verifyMenuOptions(menu);

        await menu.close();
        await verifyMenuClosed(menu);
      }
    );
  }
);

// ======================================================
// MENU-002
// ======================================================

test('MENU-002 | Verify All Items navigation from shopping cart @regression',
  async ({
    page,
    inventoryPage,
    shoppingCart,
    cartPage,
    menu,
  }) => {
    await test.step(
      'Prepare the shopping cart with two products',
      async () => {
        await addProducts(inventoryPage, shoppingCart, selectedProducts);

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
      }
    );

    await test.step(
      'Navigate to inventory using All Items',
      async () => {
        await menu.goToAllItems();

        await verifyInventoryPage(
          page,
          inventoryPage
        );
      }
    );

    await test.step(
      'Close the menu if it remains open',
      async () => {
        if (await menu.closeMenuButton.isVisible()) {
          await menu.close();
        }

        await verifyMenuClosed(menu);
      }
    );

    await test.step(
      'Verify selected products remain in the cart',
      async () => {
        await verifyCartBadge(
          shoppingCart,
          selectedProducts.length
        );

        await verifyInventoryProductStates(
          inventoryPage,
          selectedProducts
        );
      }
    );
  }
);

// ======================================================
// MENU-003
// ======================================================

test('MENU-003 | Verify About link destination @regression',
  async ({
    page,
    menu,
    inventoryPage,
  }) => {
    await test.step(
      'Open the menu and verify About link',
      async () => {
        await menu.open();
        await verifyMenuOptions(menu);

        await expect(
          menu.aboutLink
        ).toHaveAttribute(
          'href',
          expectedAboutUrl
        );
      }
    );

    await test.step(
      'Close the menu without visiting the external website',
      async () => {
        await menu.close();
        await verifyMenuClosed(menu);

        await verifyInventoryPage(
          page,
          inventoryPage
        );
      }
    );
  }
);

// ======================================================
// MENU-004
// ======================================================

test('MENU-004 | Verify Reset App State clears shopping cart contents @smoke @regression',
  async ({
    page,
    inventoryPage,
    shoppingCart,
    cartPage,
    menu,
  }, testInfo) => {
    await test.step(
      'Add two products before resetting the application',
      async () => {
        await addProducts(inventoryPage, shoppingCart, selectedProducts);
      }
    );

    await test.step(
      'Capture the populated cart state',
      async () => {
        await testInfo.attach('Before Reset App State', {
          body: await page.screenshot(),
          contentType: 'image/png',
        });
      }
    );

    await test.step(
      'Reset the application shopping cart state',
      async () => {
        await menu.resetAppState();

        await expect(page).toHaveURL(
          '/inventory.html'
        );

        await verifyCartBadge(
          shoppingCart,
          0
        );
      }
    );

    await test.step(
      'Capture immediate inventory button states',
      async () => {
        if (await menu.closeMenuButton.isVisible()) {
          await menu.close();
        }

        await verifyMenuClosed(menu);

        const immediateStates = [];

        for (const product of selectedProducts) {
          const card = inventoryPage.getProductCard(
            product.name
          );

          immediateStates.push({
            product: product.name,
            addButtonVisible:
              await inventoryPage
                .getAddToCartButton(card)
                .isVisible(),
            removeButtonVisible:
              await inventoryPage
                .getRemoveButton(card)
                .isVisible(),
          });
        }

        await testInfo.attach(
          'Immediate Reset Button States',
          {
            body: JSON.stringify(
              immediateStates,
              null,
              2
            ),
            contentType: 'application/json',
          }
        );

        await testInfo.attach(
          'Immediately After Reset',
          {
            body: await page.screenshot(),
            contentType: 'image/png',
          }
        );
      }
    );

    await test.step(
      'Open the cart and verify its contents are cleared',
      async () => {
        await shoppingCart.openCart();

        await expect(page).toHaveURL('/cart.html');

        await expect(
          cartPage.pageTitle
        ).toHaveText('Your Cart');

        await verifyCartContents(
          cartPage,
          shoppingCart,
          []
        );
      }
    );

    await test.step(
      'Return to inventory and verify restored product states',
      async () => {
        await cartPage.continueShopping();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyInventoryProductStates(
          inventoryPage,
          []
        );

        await verifyCartBadge(
          shoppingCart,
          0
        );
      }
    );

    await test.step(
      'Reload inventory and verify the empty cart persists',
      async () => {
        await page.reload();

        await verifyInventoryPage(
          page,
          inventoryPage
        );

        await verifyCartBadge(
          shoppingCart,
          0
        );

        await verifyInventoryProductStates(
          inventoryPage,
          []
        );
      }
    );
  }
);

// ======================================================
// MENU-005
// ======================================================

test('MENU-005 | Verify protected inventory access is blocked after logout @negative @smoke @regression',
  async ({
    page,
    menu,
    loginPage,
    inventoryPage,
  }) => {
    await test.step(
      'Log out from the authenticated application',
      async () => {
        await menu.logout();

        await expect(page).toHaveURL('/');

        await expect(
          loginPage.usernameInput
        ).toBeVisible();

        await expect(
          loginPage.passwordInput
        ).toBeVisible();

        await expect(
          loginPage.loginButton
        ).toBeVisible();
      }
    );

    await test.step(
      'Attempt to access protected inventory after logout',
      async () => {
        await inventoryPage.goto();
      }
    );

    await test.step(
      'Verify unauthorized access is prevented',
      async () => {
        await expect(page).toHaveURL('/');

        await expect(
          loginPage.errorMessage
        ).toBeVisible();

        await expect(
          loginPage.errorMessage
        ).toHaveText(
          unauthorizedInventoryError
        );

        await expect(
          loginPage.loginButton
        ).toBeEnabled();

        await expect(
          inventoryPage.inventoryItems
        ).toHaveCount(0);
      }
    );
  }
);
