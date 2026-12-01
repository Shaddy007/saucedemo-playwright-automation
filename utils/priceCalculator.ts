// Define the minimum required product pricing structure
type PricedProduct = {
  readonly price: number;
};

// Define the calculated order totals
export type OrderTotals = {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
};

// Expected SauceDemo tax rate
export const TAX_RATE_PERCENT = 8;

// Convert a dollar amount to integer cents
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

// Format integer cents as a dollar amount
export function formatCurrency(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

// Calculate expected order totals
export function calculateOrderTotals(
  products: readonly PricedProduct[]
): OrderTotals {
  const subtotalCents = products.reduce(
    (subtotal, product) =>
      subtotal + toCents(product.price),
    0
  );

  const taxCents = Math.round(
    (subtotalCents * TAX_RATE_PERCENT) / 100
  );

  const totalCents = subtotalCents + taxCents;

  return {
    subtotalCents,
    taxCents,
    totalCents,
  };
}