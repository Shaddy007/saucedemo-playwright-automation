import { test, expect, type Page } from '@playwright/test';
import type { InventoryPage } from '../pages/InventoryPage';
import { products, type Product } from '../test-data/productData';

// Verify the inventory page
export async function verifyInventoryPage(
  page: Page,
  inventoryPage: InventoryPage
): Promise<void> {
  await expect(page).toHaveURL('/inventory.html');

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

// Verify inventory product button state
export async function verifyInventoryProductState(
  inventoryPage: InventoryPage,
  product: Product,
  isAdded: boolean
): Promise<void> {
  const productCard = inventoryPage.getProductCard(
    product.name
  );

  await expect(productCard).toHaveCount(1);
  await expect(productCard).toBeVisible();

  const addButton =
    inventoryPage.getAddToCartButton(productCard);

  const removeButton =
    inventoryPage.getRemoveButton(productCard);

  if (isAdded) {
    await expect(removeButton).toBeVisible();
    await expect(removeButton).toBeEnabled();
    await expect(removeButton).toHaveText('Remove');

    await expect(addButton).toHaveCount(0);
  } else {
    await expect(addButton).toBeVisible();
    await expect(addButton).toBeEnabled();
    await expect(addButton).toHaveText('Add to cart');

    await expect(removeButton).toHaveCount(0);
  }
}

export async function verifyInventoryProductStates(
  inventoryPage: InventoryPage,
  expectedProducts: readonly Product[]
): Promise<void> {
  for (const product of products) {
    await test.step(`Verify inventory state: ${product.name}`, async () => {
      await verifyInventoryProductState(
        inventoryPage,
        product,
        expectedProducts.some(item => item.id === product.id)
      );
    });
  }
}
