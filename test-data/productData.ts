import productData from './products.json';

export type Product = (typeof productData.products)[number];

export const products: readonly Product[] = productData.products;

export function getProductById(productId: number): Product {
  const product = products.find(item => item.id === productId);

  if (!product) {
    throw new Error(`Product with ID ${productId} was not found`);
  }

  return product;
}
