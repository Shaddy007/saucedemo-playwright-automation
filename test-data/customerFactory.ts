import { faker } from '@faker-js/faker';

// Define the checkout customer data structure
export type CustomerData = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

// Generate synthetic customer information
export function generateCustomerData(
  overrides: Partial<CustomerData> = {}
): CustomerData {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}