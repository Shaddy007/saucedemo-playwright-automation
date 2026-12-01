# Test Coverage and Requirement Traceability

## 1. Project Overview

| Field | Details |
|---|---|
| Project Name | SauceDemo E-commerce E2E Test Automation |
| Application Under Test | https://www.saucedemo.com |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Architecture | Page Object Model (POM) |
| Test Data | JSON and Faker.js |
| Faker.js Version | 10.6.0 |
| Authentication Strategy | Playwright Storage State |
| Browser Coverage | Chromium, Firefox, WebKit |
| Execution Strategy | Cross-browser and parallel execution |
| Reporting | Playwright HTML Reporter |
| Dependency Security | npm audit |
| Current Phase | Phase 5 - Checkout Information |

### 1.1 Objective

The objective of this project is to build a scalable, maintainable,
and portfolio-ready end-to-end test automation framework covering
critical e-commerce workflows.

The framework focuses on functional validation, regression testing,
cross-browser compatibility, reusable architecture, data-driven
testing, dynamic test data generation, dependency security,
and defect detection.

---

## 2. Overall Test Coverage Summary

| Module | Planned | Automated | Remaining | Coverage | Status |
|---|---:|---:|---:|---:|---|
| Authentication | 8 | 8 | 0 | 100% | Completed |
| Inventory and Sorting | 7 | 7 | 0 | 100% | Completed |
| Product Details | 5 | 5 | 0 | 100% | Completed |
| Shopping Cart | 6 | 6 | 0 | 100% | Completed |
| Checkout Information | 6 | 6 | 0 | 100% | Completed |
| Checkout Overview and Completion | 6 | 0 | 6 | 0% | Planned |
| Menu, Navigation and Defect Detection | 7 | 0 | 7 | 0% | Planned |
| **Total** | **45** | **32** | **13** | **71.11%** | **In Progress** |

### 2.1 Coverage Calculation

- Total planned business scenarios: 45
- Total automated business scenarios: 32
- Remaining business scenarios: 13
- Overall planned scenario automation coverage: 71.11%
- Completed functional modules: 5 out of 7

Formula:

`Automation Coverage = (Automated Scenarios / Planned Scenarios) x 100`

`Automation Coverage = (32 / 45) x 100 = 71.11%`

Coverage represents automated scenarios against the planned
project scope. It does not represent source code coverage or
complete application functionality coverage.

---

## 3. Module 1 - Authentication

### 3.1 Objective

Validate successful authentication, invalid login attempts,
mandatory field validation, logout functionality, unauthorized
access prevention, and error message dismissal.

### 3.2 Preconditions

- SauceDemo is accessible.
- Valid demonstration credentials are available.
- Authentication tests execute in fresh browser contexts.
- Authentication tests do not depend on an existing authenticated
  storage state.

### 3.3 Test Scenario Coverage

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| AUTH-001 | Login with valid credentials | User is redirected to the inventory page | Passed |
| AUTH-002 | Login with a locked-out user | Appropriate locked-out error is displayed | Passed |
| AUTH-003 | Login with an incorrect password | Appropriate authentication error is displayed | Passed |
| AUTH-004 | Login with an empty username | Username validation error is displayed | Passed |
| AUTH-005 | Login with an empty password | Password validation error is displayed | Passed |
| AUTH-006 | Verify logout functionality | User is redirected to the login page | Passed |
| AUTH-007 | Access protected inventory without authentication | Unauthorized access is prevented | Passed |
| AUTH-008 | Verify error message dismissal | Authentication error message is dismissed | Passed |

### 3.4 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| AUTH-001 | Passed | Passed | Passed |
| AUTH-002 | Passed | Passed | Passed |
| AUTH-003 | Passed | Passed | Passed |
| AUTH-004 | Passed | Passed | Passed |
| AUTH-005 | Passed | Passed | Passed |
| AUTH-006 | Passed | Passed | Passed |
| AUTH-007 | Passed | Passed | Passed |
| AUTH-008 | Passed | Passed | Passed |

### 3.5 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 8 |
| Automated Scenarios | 8 |
| Browser Engines | 3 |
| Reported Test Executions | 24 |
| Reported Passed Executions | 24 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |
| Reported Pass Rate | 100% |

### 3.6 Framework Implementation

- Login Page Object.
- Reusable Menu component.
- Centralized authentication test data.
- Custom Playwright fixtures.
- Positive and negative authentication testing.
- Web-first assertions.
- Isolated browser contexts.
- Cross-browser execution.
- Authentication storage state setup.

### 3.7 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-AUTH-001 | Authenticate valid users | AUTH-001 | Covered |
| REQ-AUTH-002 | Prevent locked-out users from logging in | AUTH-002 | Covered |
| REQ-AUTH-003 | Reject invalid credentials | AUTH-003 | Covered |
| REQ-AUTH-004 | Validate mandatory username | AUTH-004 | Covered |
| REQ-AUTH-005 | Validate mandatory password | AUTH-005 | Covered |
| REQ-AUTH-006 | Allow authenticated users to log out | AUTH-006 | Covered |
| REQ-AUTH-007 | Prevent unauthorized inventory access | AUTH-007 | Covered |
| REQ-AUTH-008 | Allow users to dismiss authentication errors | AUTH-008 | Covered |

### 3.8 Scope Limitations

The following scenarios are outside the current authentication
module scope:

- User registration.
- Password reset.
- Multi-factor authentication.
- Account recovery.
- Session expiration.
- Concurrent session management.
- Authentication API testing.
- Security penetration testing.
- Protected-page access after logout as a separate scenario.

---

## 4. Module 2 - Inventory and Sorting

### 4.1 Objective

Validate product availability, catalog accuracy, product image
integrity, and alphabetical and numerical sorting functionality.

### 4.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- The inventory page is accessible.
- Expected product information is available in products.json.

### 4.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Expected Result | Status |
|---|---|---|---|---|
| INV-001 | Verify product inventory count | High | All six product cards are displayed | Passed |
| INV-002 | Verify product names and prices | High | All product names and prices match expected data | Passed |
| INV-003 | Verify product images | Medium | Correct product images are visible and loaded | Passed |
| INV-004 | Verify name sorting A-Z | High | Products are sorted alphabetically in ascending order | Passed |
| INV-005 | Verify name sorting Z-A | High | Products are sorted alphabetically in descending order | Passed |
| INV-006 | Verify price sorting Low to High | High | Prices are sorted numerically in ascending order | Passed |
| INV-007 | Verify price sorting High to Low | High | Prices are sorted numerically in descending order | Passed |

### 4.4 Verified Product Catalog

| Product ID | Product Name | Price |
|---:|---|---:|
| 4 | Sauce Labs Backpack | $29.99 |
| 0 | Sauce Labs Bike Light | $9.99 |
| 1 | Sauce Labs Bolt T-Shirt | $15.99 |
| 5 | Sauce Labs Fleece Jacket | $49.99 |
| 2 | Sauce Labs Onesie | $7.99 |
| 3 | Test.allTheThings() T-Shirt (Red) | $15.99 |

Source of expected product data:

`test-data/products.json`

### 4.5 Verified Inventory Locators

| Element | Test ID or Locator |
|---|---|
| Page title | title |
| Product card | inventory-item |
| Product name | inventory-item-name |
| Product price | inventory-item-price |
| Sorting dropdown | product-sort-container |
| Product image | img scoped to the product card |
| Product title link | item-{id}-title-link |
| Product image link | item-{id}-img-link |
| Add to cart button | /^add-to-cart-/ scoped to product card |
| Remove button | /^remove-/ scoped to product card |

Inventory page URL:

`/inventory.html`

Expected page title:

`Products`

### 4.6 Sorting Configuration

| Sorting Option | Application Value | Test ID |
|---|---|---|
| Name (A to Z) | az | INV-004 |
| Name (Z to A) | za | INV-005 |
| Price (low to high) | lohi | INV-006 |
| Price (high to low) | hilo | INV-007 |

### 4.7 Image Validation Strategy

The product image validation checks:

- Expected product card exists exactly once.
- Exactly one image exists inside the product card.
- Product image is visible.
- Image source matches expected test data.
- Alternative text matches the product name.
- Image loading is complete.
- Natural image width is greater than zero.
- Natural image height is greater than zero.

### 4.8 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| INV-001 | Passed | Passed | Passed |
| INV-002 | Passed | Passed | Passed |
| INV-003 | Passed | Passed | Passed |
| INV-004 | Passed | Passed | Passed |
| INV-005 | Passed | Passed | Passed |
| INV-006 | Passed | Passed | Passed |
| INV-007 | Passed | Passed | Passed |

### 4.9 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 7 |
| Automated Scenarios | 7 |
| Browser Engines | 3 |
| Reported Test Executions | 21 |
| Reported Passed Executions | 21 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |
| Reported Pass Rate | 100% |

### 4.10 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-INV-001 | Display the complete product catalog | INV-001 | Covered |
| REQ-INV-002 | Display accurate product names and prices | INV-002 | Covered |
| REQ-INV-003 | Display correct and successfully loaded product images | INV-003 | Covered |
| REQ-INV-004 | Support ascending alphabetical sorting | INV-004 | Covered |
| REQ-INV-005 | Support descending alphabetical sorting | INV-005 | Covered |
| REQ-INV-006 | Support ascending numerical price sorting | INV-006 | Covered |
| REQ-INV-007 | Support descending numerical price sorting | INV-007 | Covered |

### 4.11 Refactoring and Optimization

- Centralized product data in JSON.
- Reusable Inventory Page Object.
- Exact product identification using scoped locators.
- TypeScript union type for sorting options.
- Typed sorting scenario configuration.
- Data-driven sorting test registration.
- Independent expected sorting sequences.
- Opposite initial sorting state validation.
- Product integrity validation after price sorting.
- Reusable reporting steps using test.step().
- Preservation of all seven original test scenarios.

### 4.12 Scope Limitations

- Inventory management and stock updates are not covered.
- Product creation, modification, and deletion are not covered.
- Product search and filtering are not covered.
- Pagination is not covered.
- Equal-price product tie ordering is not independently enforced.
- Image checks do not include pixel-level visual comparison.
- Image source expectations may require updates after application
  asset changes.

---

## 5. Module 3 - Product Details

### 5.1 Objective

Validate navigation to individual product details pages,
product information accuracy, navigation back to inventory,
and cart functionality directly from product details.

### 5.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- The inventory page is accessible.
- All six expected products are available.
- Product identifiers, descriptions, prices, and image information
  are available in products.json.
- The cart is initially empty for cart functionality testing.

### 5.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| PD-001 | Open product details by clicking product name | High | Smoke, Regression | Correct product details page opens | Passed |
| PD-002 | Open product details by clicking product image | High | Regression | Correct product details page opens | Passed |
| PD-003 | Verify product name, description, price and image | High | Regression | Product information matches expected data | Passed |
| PD-004 | Verify navigation back to inventory | High | Regression | User returns to the complete inventory page | Passed |
| PD-005 | Verify add and remove product from product details | High | Smoke, Regression | Cart badge and button states update correctly | Passed |

### 5.4 Product-Level Coverage

| Product Name | PD-001 | PD-002 | PD-003 | PD-004 | PD-005 |
|---|---|---|---|---|---|
| Sauce Labs Backpack | Passed | Passed | Passed | Passed | Passed |
| Sauce Labs Bike Light | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Bolt T-Shirt | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Fleece Jacket | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Onesie | N/A | N/A | Passed | Passed | Passed |
| Test.allTheThings() T-Shirt (Red) | N/A | N/A | Passed | Passed | Passed |

N/A indicates that the product is not included in the specific
scenario's current automated dataset.

PD-001 and PD-002 use Sauce Labs Backpack as the representative
navigation product.

PD-003, PD-004, and PD-005 validate all six products using
centralized JSON test data.

### 5.5 Verified Product Details URLs

| Product | Product ID | Relative URL |
|---|---:|---|
| Sauce Labs Backpack | 4 | /inventory-item.html?id=4 |
| Sauce Labs Bike Light | 0 | /inventory-item.html?id=0 |
| Sauce Labs Bolt T-Shirt | 1 | /inventory-item.html?id=1 |
| Sauce Labs Fleece Jacket | 5 | /inventory-item.html?id=5 |
| Sauce Labs Onesie | 2 | /inventory-item.html?id=2 |
| Test.allTheThings() T-Shirt (Red) | 3 | /inventory-item.html?id=3 |

### 5.6 Product Details Locators

| Element | Test ID |
|---|---|
| Product name | inventory-item-name |
| Product description | inventory-item-desc |
| Product price | inventory-item-price |
| Back to products button | back-to-products |
| Add to cart button | add-to-cart |
| Remove button | remove |
| Shopping cart link | shopping-cart-link |
| Shopping cart badge | shopping-cart-badge |

### 5.7 Product Image Locators

| Product | Image Test ID |
|---|---|
| Sauce Labs Backpack | item-sauce-labs-backpack-img |
| Sauce Labs Bike Light | item-sauce-labs-bike-light-img |
| Sauce Labs Bolt T-Shirt | item-sauce-labs-bolt-t-shirt-img |
| Sauce Labs Fleece Jacket | item-sauce-labs-fleece-jacket-img |
| Sauce Labs Onesie | item-sauce-labs-onesie-img |
| Test.allTheThings() T-Shirt (Red) | item-test.allthethings()-t-shirt-(red)-img |

### 5.8 Product Test Data Structure

| Property | Type | Purpose |
|---|---|---|
| id | number | Identifies the product and its details URL |
| name | string | Expected product name |
| description | string | Expected product description |
| price | number | Expected numerical product price |
| imageSrc | string | Expected product image source |
| detailsImageTestId | string | Product details image locator |

Product information is based on the observed standard-user
application catalog.

The inspection data is stored as a static test baseline rather
than dynamically reading expected values during test execution.

### 5.9 Product Information Validation

PD-003 validates the following for every product:

- Correct product details URL.
- Visible Back to products button.
- Exactly one product name element.
- Correct and visible product name.
- Exactly one product description element.
- Correct and visible product description.
- Exactly one product price element.
- Correct and visible product price.
- Exactly one expected product image.
- Visible product image.
- Correct image source.
- Correct alternative text.
- Successful image loading.
- Positive natural image dimensions.

### 5.10 Back Navigation Validation

PD-004 validates the following for every product:

- Correct product details page is opened.
- Product identity matches expected data.
- Back to products button is visible.
- Application back navigation works correctly.
- Inventory URL is restored.
- Inventory page title is Products.
- All six expected product cards are displayed.
- Every expected product exists exactly once.
- Product details back button is no longer present.

### 5.11 Cart State Transition Coverage

| Validation | Initial State | After Adding | After Removing |
|---|---|---|---|
| Add to cart button | Visible and enabled | Absent | Visible and enabled |
| Remove button | Absent | Visible and enabled | Absent |
| Cart badge count | 0 elements | 1 element | 0 elements |
| Cart badge text | N/A | 1 | N/A |
| Product details URL | Correct | Unchanged | Unchanged |

PD-005 verifies the complete empty-to-populated-to-empty
cart state transition for all six products.

The scenario also verifies the expected Add to cart and Remove
button text, and the visibility of the shopping cart link
during the initial and restored empty states.

### 5.12 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| PD-001 | Passed | Passed | Passed |
| PD-002 | Passed | Passed | Passed |
| PD-003 | Passed | Passed | Passed |
| PD-004 | Passed | Passed | Passed |
| PD-005 | Passed | Passed | Passed |

### 5.13 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 5 |
| Automated Scenarios | 5 |
| Browser Engines | 3 |
| Reported Test Executions | 15 |
| Reported Passed Executions | 15 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |
| Reported Pass Rate | 100% |

The product-level iterations inside PD-003, PD-004, and PD-005
are reported as individual test steps rather than separately
registered business test cases.

### 5.14 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-PD-001 | Allow users to open product details through the product name | PD-001 | Covered |
| REQ-PD-002 | Allow users to open product details through the product image | PD-002 | Covered |
| REQ-PD-003 | Display accurate product names, descriptions, prices and images | PD-003 | Covered |
| REQ-PD-004 | Allow users to navigate back to the complete inventory page | PD-004 | Covered |
| REQ-PD-005 | Allow users to add and remove products directly from product details | PD-005 | Covered |

### 5.15 Framework Implementation

- Reusable ProductDetailsPage Page Object.
- Extended InventoryPage navigation methods.
- ProductDetailsPage custom fixture.
- Extended JSON product dataset.
- Product ID-based navigation.
- Data-driven product validation.
- Dynamic product image locator selection.
- Web-first URL and element assertions.
- Image loading validation using expect.poll().
- Positive and negative element state assertions.
- Cart state transition testing.
- Nested test.step() reporting.
- Cross-browser regression testing.

### 5.16 Refactoring and Optimization

| Helper Function | Responsibility |
|---|---|
| verifyDetailsPage() | Validate the product details URL and page availability |
| verifyProductIdentity() | Validate the uniqueness, visibility, and accuracy of the product name |
| verifyEmptyCart() | Validate the empty cart and Add to cart button state |
| verifySingleItemCart() | Validate the populated cart and Remove button state |

Additional improvements:

- Removed repeated hardcoded product names.
- Retrieved the representative product from centralized JSON data.
- Derived the Product type from the JSON dataset.
- Added a fail-fast check for missing representative test data.
- Strengthened destination product identity validation.
- Preserved existing test IDs and tags.
- Preserved all five original business scenarios.
- Kept module-specific assertion helpers inside the test suite.
- Integrated the reusable ShoppingCart component during Phase 4.
- Preserved existing cartLink and cartBadge properties for
  backward compatibility.

### 5.17 Scope Limitations

- Name and image navigation tests use one representative product.
- Invalid product ID handling is not covered.
- Direct product URL access is not independently tested.
- Product sorting state persistence after back navigation is not covered.
- Product image pixel-level comparison is not covered.
- Product description content is based on an observed catalog baseline.
- Multi-product cart management is covered separately in Module 4.
- Shopping cart page contents and product quantities are covered
  separately in Module 4.
- Checkout and order completion are outside this module.
- Cart persistence across independent browser sessions is not covered.
- Special-user defect detection remains planned.

---

## 6. Module 4 - Shopping Cart

### 6.1 Objective

Validate single and multiple product additions, shopping cart
badge accuracy, product information, product quantities,
individual and complete product removal, empty cart behavior,
Continue Shopping navigation, and cart persistence.

### 6.2 Preconditions

- SauceDemo is accessible.
- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an isolated browser context.
- The shopping cart is initially empty.
- The inventory page is accessible.
- All six expected products are available.
- Expected product information is available in products.json.

### 6.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| CART-001 | Add a single product to the cart from inventory | High | Smoke, Regression | Correct product is added and cart badge displays 1 | Passed |
| CART-002 | Add multiple products and verify cart badge | High | Smoke, Regression | All six products are added and the badge updates correctly | Passed |
| CART-003 | Verify product names, descriptions, prices and quantities | High | Regression | Cart information matches the expected dataset | Passed |
| CART-004 | Remove a single product from the shopping cart | High | Smoke, Regression | Selected product is removed without affecting remaining products | Passed |
| CART-005 | Remove all products and verify empty cart | High | Regression | All products are removed and the cart badge disappears | Passed |
| CART-006 | Verify Continue Shopping navigation and cart persistence | High | Regression | Cart contents persist during navigation and page reload | Passed |

### 6.4 Application URLs and Expected Texts

| Element | Expected Value |
|---|---|
| Inventory URL | /inventory.html |
| Shopping cart URL | /cart.html |
| Inventory page title | Products |
| Shopping cart page title | Your Cart |
| Add button text | Add to cart |
| Remove button text | Remove |
| Individual product quantity | 1 |
| Empty cart badge | Absent |

### 6.5 Shopping Cart Locators

| Element | Test ID or Locator |
|---|---|
| Shopping cart link | shopping-cart-link |
| Shopping cart badge | shopping-cart-badge |
| Page title | title |
| Cart item | inventory-item |
| Product name | inventory-item-name |
| Product description | inventory-item-desc |
| Product price | inventory-item-price |
| Product quantity | item-quantity |
| Inventory add button | /^add-to-cart-/ scoped to product card |
| Inventory remove button | /^remove-/ scoped to product card |
| Cart remove button | /^remove-/ scoped to cart item |
| Continue shopping button | continue-shopping |
| Checkout button | checkout |

### 6.6 Product Dataset Coverage

| Product | CART-001 | CART-002 | CART-003 | CART-004 | CART-005 | CART-006 |
|---|---|---|---|---|---|---|
| Sauce Labs Backpack | Added | Added | Validated | Retained | Removed | Persisted |
| Sauce Labs Bike Light | N/A | Added | Validated | Removed | Removed | Persisted |
| Sauce Labs Bolt T-Shirt | N/A | Added | Validated | Retained | Removed | Added and persisted |
| Sauce Labs Fleece Jacket | N/A | Added | Validated | N/A | Removed | Not added |
| Sauce Labs Onesie | N/A | Added | Validated | N/A | Removed | Not added |
| Test.allTheThings() T-Shirt (Red) | N/A | Added | Validated | N/A | Removed | Not added |

N/A indicates that the product is outside the scenario's
selected dataset.

All expected product information is reused from:

`test-data/products.json`

### 6.7 CART-001 - Single Product Addition

Target product:

`Sauce Labs Backpack`

Validation coverage:

- Verify the inventory page URL and title.
- Verify the initial empty cart state.
- Verify the expected inventory product count.
- Verify the target product exists exactly once.
- Verify the target product card is visible.
- Verify the Add to cart button is visible and enabled.
- Verify the Remove button is initially absent.
- Add Sauce Labs Backpack to the shopping cart.
- Verify the Remove button replaces the Add to cart button.
- Verify the cart badge displays 1.
- Open the shopping cart page.
- Verify the cart page URL and title.
- Verify exactly one expected cart item.
- Validate product name, description, price, and quantity.
- Verify the Remove button.
- Verify Continue Shopping is available.
- Verify Checkout is available.

Expected cart state transition:

`Empty Cart -> One Product Added -> Cart Page Validation`

### 6.8 CART-002 - Multiple Product Addition

Validation coverage:

- Verify the initial empty cart.
- Verify the initial Add to cart button for each product.
- Add all six products individually.
- Verify the cart badge after every successful addition.
- Verify the Remove button replaces each Add to cart button.
- Verify all six products remain added.
- Verify the final cart badge displays 6.
- Open the shopping cart.
- Verify exactly six cart items.
- Verify each product exists exactly once.
- Validate all product information against expected data.

Expected cart badge progression:

`0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6`

### 6.9 CART-003 - Product Information Validation

The complete six-product catalog is added to the shopping cart.

The following information is validated for every cart item:

- Product identity and uniqueness.
- Product visibility.
- Exact product name.
- Exact product description.
- Expected formatted price.
- Quantity of 1.
- Visible and enabled Remove button.

Additional validations:

- Total cart item count matches the expected product count.
- Total quantity is calculated using the displayed quantities.
- Total quantity equals the expected product count.
- Cart badge matches the calculated total quantity.
- Checkout button is visible and enabled.

| Product | Expected Quantity |
|---|---:|
| Sauce Labs Backpack | 1 |
| Sauce Labs Bike Light | 1 |
| Sauce Labs Bolt T-Shirt | 1 |
| Sauce Labs Fleece Jacket | 1 |
| Sauce Labs Onesie | 1 |
| Test.allTheThings() T-Shirt (Red) | 1 |
| **Total** | **6** |

### 6.10 CART-004 - Single Product Removal

Initial products:

- Sauce Labs Backpack.
- Sauce Labs Bike Light.
- Sauce Labs Bolt T-Shirt.

Product selected for removal:

`Sauce Labs Bike Light`

Expected remaining products:

- Sauce Labs Backpack.
- Sauce Labs Bolt T-Shirt.

Validation coverage:

- Verify the initial three-product cart.
- Remove the selected Bike Light product.
- Verify the removed product is absent.
- Verify the shopping cart URL remains unchanged.
- Verify the cart badge decreases from 3 to 2.
- Verify exactly two cart items remain.
- Verify remaining products retain their expected information.
- Verify Checkout remains visible and enabled.
- Navigate back to inventory.
- Verify the removed product's Add to cart button is restored.
- Verify remaining products retain their Remove buttons.
- Verify the cart badge remains consistent.

Expected cart state transition:

`3 Products -> Remove Bike Light -> 2 Products`

### 6.11 CART-005 - Complete Cart Removal

Validation coverage:

- Add all six products.
- Verify the initial six-product cart.
- Remove products individually.
- Verify every removed product is absent.
- Verify remaining cart contents after every removal.
- Verify remaining product information is unchanged.
- Verify incremental cart badge reductions.
- Verify the shopping cart URL remains unchanged.
- Verify zero cart items after the final removal.
- Verify the cart badge disappears.
- Verify Continue Shopping remains available.
- Return to inventory.
- Verify all six Add to cart buttons are restored.
- Verify all inventory Remove buttons are absent.
- Reopen the cart.
- Confirm the shopping cart remains empty.

Expected cart badge progression:

`6 -> 5 -> 4 -> 3 -> 2 -> 1 -> 0`

The checkout button state on an empty cart is not asserted.

### 6.12 CART-006 - Continue Shopping and Cart Persistence

Initial products:

- Sauce Labs Backpack.
- Sauce Labs Bike Light.

Additional product:

`Sauce Labs Bolt T-Shirt`

Validation coverage:

- Add the initial two products.
- Open the shopping cart.
- Validate both products and the cart badge.
- Click Continue Shopping.
- Verify navigation back to inventory.
- Verify the preserved cart badge.
- Verify existing products retain their Remove buttons.
- Verify the additional product is initially not added.
- Add Bolt T-Shirt without losing existing products.
- Verify the cart badge increases to 3.
- Reopen the shopping cart.
- Verify all three expected products.
- Reload the shopping cart page.
- Verify all three products and their information persist.
- Verify the cart badge remains consistent after reload.
- Return to inventory.
- Verify the correct button states for all six products.

Expected workflow:

`Inventory -> Add 2 Products -> Cart -> Continue Shopping`

`-> Add 1 Product -> Cart -> Reload -> Inventory`

| Product | Expected Final State |
|---|---|
| Sauce Labs Backpack | Added |
| Sauce Labs Bike Light | Added |
| Sauce Labs Bolt T-Shirt | Added |
| Sauce Labs Fleece Jacket | Not Added |
| Sauce Labs Onesie | Not Added |
| Test.allTheThings() T-Shirt (Red) | Not Added |

Persistence is validated within the same authenticated
browser context, not across independent browser sessions.

### 6.13 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| CART-001 | Passed | Passed | Passed |
| CART-002 | Passed | Passed | Passed |
| CART-003 | Passed | Passed | Passed |
| CART-004 | Passed | Passed | Passed |
| CART-005 | Passed | Passed | Passed |
| CART-006 | Passed | Passed | Passed |

### 6.14 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 6 |
| Automated Scenarios | 6 |
| Browser Engines | 3 |
| Reported Business Test Executions | 18 |
| Reported Passed Executions | 18 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |
| Reported Pass Rate | 100% |

The authentication setup execution is excluded from
business scenario coverage.

### 6.15 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CART-001 | Allow users to add an individual product | CART-001 | Covered |
| REQ-CART-002 | Support multiple product additions and accurate badge updates | CART-002 | Covered |
| REQ-CART-003 | Display accurate cart product information and quantities | CART-003 | Covered |
| REQ-CART-004 | Allow removal of an individual product | CART-004 | Covered |
| REQ-CART-005 | Allow complete cart removal and restore the empty state | CART-005 | Covered |
| REQ-CART-006 | Preserve cart contents during navigation and page reload | CART-006 | Covered |

### 6.16 Framework Implementation

| File | Responsibility |
|---|---|
| components/ShoppingCart.ts | Shared cart link, badge locators, and cart navigation |
| pages/CartPage.ts | Cart page locators, product identification, removal, and navigation |
| pages/InventoryPage.ts | Product-specific add and remove actions |
| pages/ProductDetailsPage.ts | Reuse shared ShoppingCart locators |
| fixtures/testFixtures.ts | Provide ShoppingCart and CartPage instances |
| tests/cart/cart.spec.ts | Six independent shopping cart scenarios |
| test-data/products.json | Centralized expected product information |

Existing ProductDetailsPage locator properties are preserved
to maintain backward compatibility with Phase 3 tests.

### 6.17 Reusable Assertion and Action Helpers

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve expected product information using its ID |
| verifyCartBadge() | Validate empty or populated cart badge state |
| verifyInventoryPage() | Validate inventory URL, title, and product count |
| verifyInventoryProductState() | Validate Add to cart and Remove button states |
| verifyCartPage() | Validate cart URL, title, and navigation controls |
| verifyCartItem() | Validate individual cart product information |
| verifyCartContents() | Validate complete expected cart contents |
| addProducts() | Add products and verify incremental badge updates |

### 6.18 Refactoring and Optimization

- Introduced a reusable ShoppingCart component.
- Centralized shared cart badge and navigation locators.
- Integrated the component into ProductDetailsPage.
- Preserved previous Page Object interfaces.
- Introduced the CartPage Page Object.
- Extended InventoryPage product management methods.
- Extended custom Playwright fixtures.
- Reused the existing centralized JSON product dataset.
- Used scoped regular expression locators for product buttons.
- Used exact product name matching.
- Extracted repeated assertion and action logic.
- Derived the Product type from the JSON dataset.
- Used readonly product arrays for reusable helper parameters.
- Used TypeScript array methods for expected cart state management.
- Used nested test.step() reporting.
- Avoided arbitrary hardcoded waits.
- Used independent browser contexts.
- Preserved all previous 20 business scenarios.
- Registered six new independent business scenarios.

### 6.19 Scope Limitations

- Quantity editing is not independently tested.
- Duplicate product addition is not a separate scenario.
- Removing a product directly from inventory is not a separately
  registered business scenario.
- Cart persistence across independent browser sessions is not covered.
- Empty-cart checkout behavior is not independently tested.
- Product discounts, taxes, and order totals are outside this module.
- Checkout information is covered separately in Module 5.
- Checkout overview and order completion remain planned.
- Special-user cart defects remain part of planned defect testing.
- Product-level iterations are reported as test steps rather than
  independently registered business test cases.

---

## 7. Module 5 - Checkout Information

### 7.1 Objective

Validate checkout information submission, mandatory field
validation, error message dismissal, validation recovery,
checkout cancellation, cart preservation, and successful
navigation to the checkout overview.

Introduce dynamic synthetic customer data generation using
Faker.js and integrate it into the existing fixture-based
automation architecture.

### 7.2 Preconditions

- SauceDemo is accessible.
- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an independent browser context.
- The shopping cart is initially empty.
- The expected product catalog is available.
- Faker.js 10.6.0 is installed.
- The required Page Objects and custom fixtures are available.
- Two selected products are added before checkout.
- The checkout information form is initially empty.

### 7.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| CI-001 | Submit valid checkout information using Faker.js | High | Smoke, Regression | User proceeds to Checkout Overview | Passed |
| CI-002 | Submit empty checkout form and dismiss validation error | High | Regression | Required-field error appears, can be dismissed, and valid submission succeeds | Passed |
| CI-003 | Verify checkout validation without first name | High | Regression | First name validation error appears and blocks checkout progression | Passed |
| CI-004 | Verify checkout validation without last name | High | Regression | Last name validation error appears and blocks checkout progression | Passed |
| CI-005 | Verify checkout validation without postal code | High | Regression | Postal code validation error appears and blocks checkout progression | Passed |
| CI-006 | Cancel checkout and verify cart persistence | High | Regression | User returns to the cart without losing selected products | Passed |

The CI prefix represents Checkout Information.

### 7.4 Application URLs and Expected Texts

| Page | Relative URL | Expected Title |
|---|---|---|
| Inventory | /inventory.html | Products |
| Shopping Cart | /cart.html | Your Cart |
| Checkout Information | /checkout-step-one.html | Checkout: Your Information |
| Checkout Overview | /checkout-step-two.html | Checkout: Overview |

Checkout Overview validation in this module focuses on
successful navigation, page title, cart badge preservation,
and absence of a validation error.

Detailed overview and order calculation validation remain
within the scope of Module 6.

### 7.5 Checkout Information Locators

| Element | Test ID |
|---|---|
| Page title | title |
| First name input | firstName |
| Last name input | lastName |
| Postal code input | postalCode |
| Continue button | continue |
| Cancel button | cancel |
| Validation error message | error |
| Error close button | error-button |
| Shopping cart link | shopping-cart-link |
| Shopping cart badge | shopping-cart-badge |

### 7.6 Expected Validation Messages

| Validation Condition | Expected Error Message |
|---|---|
| All fields empty | Error: First Name is required |
| First name missing | Error: First Name is required |
| Last name missing | Error: Last Name is required |
| Postal code missing | Error: Postal Code is required |

The expected error messages are maintained independently
from the actual runtime error messages.

The tests validate the exact expected error text using
Playwright web-first assertions.

### 7.7 Selected Product Dataset

| Product ID | Product Name | Price | Quantity |
|---:|---|---:|---:|
| 4 | Sauce Labs Backpack | $29.99 | 1 |
| 0 | Sauce Labs Bike Light | $9.99 | 1 |

Expected shopping cart badge before checkout:

`2`

Expected shopping cart item count:

`2`

The selected products are retrieved from the existing
centralized JSON dataset using their product IDs.

Source:

`test-data/products.json`

The checkout information module does not calculate or assert
the final order subtotal, tax, or total amount.

### 7.8 Dynamic Customer Test Data

Customer information is generated using Faker.js.

Factory file:

`test-data/customerFactory.ts`

Installed dependency:

`@faker-js/faker@10.6.0`

| Field | Type | Faker Method |
|---|---|---|
| firstName | string | faker.person.firstName() |
| lastName | string | faker.person.lastName() |
| postalCode | string | faker.location.zipCode('#####') |

The postal code generator uses a five-digit pattern.

Postal codes are represented as strings to preserve
possible leading zeroes.

The generated data is synthetic and does not require
real customer information.

### 7.9 Customer Data Factory

The customer factory exposes the following type:

```typescript
export type CustomerData = {
  firstName: string;
  lastName: string;
  postalCode: string;
};
```

Factory function:

`generateCustomerData()`

The function supports optional field overrides using
Partial<CustomerData>.

Example:

```typescript
const customer = generateCustomerData();

const customerWithoutFirstName =
  generateCustomerData({
    firstName: '',
  });
```

The current negative tests create invalid data from the
customerData fixture by overriding one required field.

This preserves the original valid customer data for
subsequent error recovery testing.

### 7.10 Custom Customer Data Fixture

Fixture name:

`customerData`

Responsibilities:

- Generate synthetic customer information.
- Provide strongly typed customer data to the test.
- Attach the generated customer data to the Playwright report.
- Maintain independent customer data for each test execution
  that requests the fixture.

Report attachment:

`Generated Customer Data`

Attachment format:

`application/json`

The generated information is created per fixture instance.
Random generation does not guarantee unique values across
all executions.

The fixture is not currently configured with a fixed
random seed.

Generated values are attached to reports to support
failure investigation.

### 7.11 Common Test Preconditions

A test.beforeEach() hook prepares the checkout information
page independently before each checkout scenario.

Common workflow:

1. Open the inventory page.
2. Verify the inventory URL and title.
3. Verify the expected six-product catalog count.
4. Verify the initial empty cart badge state.
5. Locate Sauce Labs Backpack.
6. Add the Backpack to the shopping cart.
7. Verify the cart badge displays 1.
8. Locate Sauce Labs Bike Light.
9. Add the Bike Light to the shopping cart.
10. Verify the cart badge displays 2.
11. Open the shopping cart page.
12. Verify the shopping cart URL and title.
13. Verify the exact two expected cart items.
14. Validate product names, descriptions, prices, and quantities.
15. Verify the Checkout button is visible and enabled.
16. Click Checkout.
17. Verify the Checkout Information URL and title.
18. Verify the form input fields and controls.
19. Verify the form is initially empty.
20. Verify the validation error is initially hidden.
21. Verify the cart badge still displays 2.

The hook eliminates repeated setup logic while maintaining
independent test execution.

No checkout test depends on the execution results of another
checkout test.

### 7.12 Checkout Form Readiness Validation

The common checkout page assertion helper validates:

- Correct Checkout Information URL.
- Correct Checkout Information page title.
- Exactly one First Name input.
- Exactly one Last Name input.
- Exactly one Postal Code input.
- All three input fields are visible.
- All three input fields are enabled.
- All three input fields are editable.
- Continue button is visible and enabled.
- Cancel button is visible and enabled.

The initial form state is validated separately.

| Field | Expected Initial Value |
|---|---|
| First name | Empty string |
| Last name | Empty string |
| Postal code | Empty string |
| Error message | Hidden or absent |
| Cart badge | 2 |

### 7.13 CI-001 - Valid Checkout Information

Test classification:

- Positive functional testing.
- Smoke testing.
- Regression testing.
- Dynamic data-driven testing.

Validation coverage:

- Retrieve customer data from the custom fixture.
- Verify the generated first name is non-empty.
- Verify the generated last name is non-empty.
- Verify the generated postal code contains five digits.
- Fill all three checkout information fields.
- Verify the actual input values match the generated data.
- Verify no validation error is displayed.
- Click Continue.
- Verify successful navigation to Checkout Overview.
- Verify the expected overview page title.
- Verify the shopping cart badge remains 2.
- Verify no validation error is displayed on the destination page.

Expected workflow:

`Inventory -> Cart -> Checkout Information -> Checkout Overview`

Expected result:

Valid customer information allows checkout progression.

### 7.14 CI-002 - Empty Form and Error Dismissal

Test classification:

- Negative functional testing.
- Required-field validation.
- Error dismissal testing.
- Error recovery testing.
- Regression testing.

Validation coverage:

- Verify all three checkout fields are empty.
- Click Continue without entering information.
- Verify the validation error is displayed.
- Verify the exact first-name-required error message.
- Verify the application remains on Checkout Information.
- Verify all three fields remain empty.
- Verify the cart badge remains 2.
- Verify the error close button is visible and enabled.
- Click the error close button.
- Verify the error message becomes hidden or absent.
- Verify the error close button becomes hidden or absent.
- Verify the checkout page remains available.
- Fill the form with valid Faker-generated information.
- Verify the entered field values.
- Click Continue again.
- Verify successful navigation to Checkout Overview.

Expected initial error:

`Error: First Name is required`

Expected state transition:

`Empty Form -> Validation Error -> Dismiss Error`

`-> Correct Information -> Checkout Overview`

### 7.15 CI-003 - Missing First Name

Test classification:

- Negative functional testing.
- Mandatory field validation.
- Data-driven testing.
- Error recovery testing.
- Regression testing.

Input conditions:

| Field | Input |
|---|---|
| First name | Empty |
| Last name | Valid generated value |
| Postal code | Valid generated value |

Validation coverage:

- Create invalid customer data with an empty first name.
- Preserve the original valid customer data.
- Attach the submitted invalid data to the test report.
- Fill the checkout information form.
- Verify all entered field values.
- Submit the form.
- Verify the exact required-field error.
- Verify checkout progression is blocked.
- Verify the checkout page remains available.
- Verify the entered information is preserved.
- Verify the cart badge remains 2.
- Restore the original valid customer information.
- Resubmit the form.
- Verify successful checkout overview navigation.

Expected error:

`Error: First Name is required`

### 7.16 CI-004 - Missing Last Name

Test classification:

- Negative functional testing.
- Mandatory field validation.
- Data-driven testing.
- Error recovery testing.
- Regression testing.

Input conditions:

| Field | Input |
|---|---|
| First name | Valid generated value |
| Last name | Empty |
| Postal code | Valid generated value |

Validation coverage:

- Create invalid customer data with an empty last name.
- Preserve the original valid customer data.
- Attach the submitted invalid data to the report.
- Fill the checkout form.
- Verify all entered field values.
- Submit the form.
- Verify the exact last-name-required error.
- Verify checkout progression is blocked.
- Verify the entered information is preserved.
- Verify the cart badge remains 2.
- Correct the missing field using the original customer data.
- Resubmit the form.
- Verify successful checkout overview navigation.

Expected error:

`Error: Last Name is required`

### 7.17 CI-005 - Missing Postal Code

Test classification:

- Negative functional testing.
- Mandatory field validation.
- Data-driven testing.
- Error recovery testing.
- Regression testing.

Input conditions:

| Field | Input |
|---|---|
| First name | Valid generated value |
| Last name | Valid generated value |
| Postal code | Empty |

Validation coverage:

- Create invalid customer data with an empty postal code.
- Preserve the original valid customer data.
- Attach the submitted invalid data to the report.
- Fill the checkout form.
- Verify all entered field values.
- Submit the form.
- Verify the exact postal-code-required error.
- Verify checkout progression is blocked.
- Verify the entered information is preserved.
- Verify the cart badge remains 2.
- Restore the original valid customer information.
- Resubmit the form.
- Verify successful checkout overview navigation.

Expected error:

`Error: Postal Code is required`

### 7.18 CI-006 - Checkout Cancellation and Cart Persistence

Test classification:

- Functional testing.
- Navigation testing.
- Cart persistence testing.
- Regression testing.

Validation coverage:

- Enter valid generated customer information.
- Verify the entered field values.
- Verify the cart badge displays 2.
- Click the Cancel button.
- Verify navigation back to the shopping cart.
- Verify the shopping cart URL and title.
- Verify exactly two expected products remain in the cart.
- Verify product names, descriptions, prices, and quantities.
- Verify the cart badge remains 2.
- Verify Checkout remains visible and enabled.
- Verify Continue Shopping remains visible and enabled.
- Return to the inventory page.
- Verify the inventory URL and title.
- Verify all six inventory products are available.
- Verify the selected products retain their Remove buttons.
- Verify the remaining products retain their Add to cart buttons.
- Verify the cart badge remains consistent.
- Reopen the shopping cart.
- Verify the original products remain unchanged.
- Restart checkout.
- Verify the Checkout Information page is available again.
- Verify the cart badge remains 2.

Expected workflow:

`Checkout Information -> Cancel -> Cart`

`-> Continue Shopping -> Inventory -> Cart -> Checkout Information`

The scenario verifies that cancellation does not remove
selected products.

Customer form value persistence after restarting checkout
is not independently asserted.

### 7.19 Required-Field Validation Matrix

| Test ID | First Name | Last Name | Postal Code | Expected Initial Result |
|---|---|---|---|---|
| CI-001 | Valid | Valid | Valid | Checkout Overview |
| CI-002 | Empty | Empty | Empty | First name error |
| CI-003 | Empty | Valid | Valid | First name error |
| CI-004 | Valid | Empty | Valid | Last name error |
| CI-005 | Valid | Valid | Empty | Postal code error |
| CI-006 | Valid | Valid | Valid | Return to cart after cancellation |

Valid values are generated dynamically through Faker.js.

For CI-006, the form is cancelled rather than submitted.

### 7.20 Data-Driven Test Registration

CI-003, CI-004, and CI-005 are registered through a
typed validation scenario configuration.

| Configuration Property | Responsibility |
|---|---|
| id | Unique business test identifier |
| title | Human-readable scenario title |
| missingField | Customer field to override with an empty value |
| expectedError | Expected validation message |

The missingField property uses:

`keyof CustomerData`

This restricts the field configuration to valid properties
defined in the CustomerData type.

Each configured scenario is registered as a separate
Playwright test using a loop.

The three validation scenarios are independently visible
in the Playwright test report.

The negative test data is derived without modifying
the original customer data object.

### 7.21 Error Recovery Coverage

| Test ID | Initial Error | Recovery Action | Expected Final State |
|---|---|---|---|
| CI-002 | Empty form validation | Dismiss error and fill all fields | Checkout Overview |
| CI-003 | Missing first name | Restore valid customer information | Checkout Overview |
| CI-004 | Missing last name | Restore valid customer information | Checkout Overview |
| CI-005 | Missing postal code | Restore valid customer information | Checkout Overview |

Error recovery checks ensure that validation failures
do not permanently prevent a user from progressing
after correcting the required information.

### 7.22 Cart Preservation Coverage

| Workflow | Expected Badge | Validation |
|---|---:|---|
| Initial checkout | 2 | Both selected products verified before checkout |
| Invalid form submission | 2 | Cart badge remains unchanged |
| Successful checkout information submission | 2 | Badge remains unchanged on Checkout Overview |
| Checkout cancellation | 2 | Exact cart contents verified |
| Return to inventory after cancellation | 2 | Correct product button states verified |
| Restart checkout | 2 | Checkout Information is available again |

Detailed product-level validation on Checkout Overview
is reserved for Module 6.

### 7.23 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| CI-001 | Passed | Passed | Passed |
| CI-002 | Passed | Passed | Passed |
| CI-003 | Passed | Passed | Passed |
| CI-004 | Passed | Passed | Passed |
| CI-005 | Passed | Passed | Passed |
| CI-006 | Passed | Passed | Passed |

### 7.24 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 6 |
| Automated Scenarios | 6 |
| Browser Engines | 3 |
| Reported Business Test Executions | 18 |
| Reported Passed Executions | 18 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |
| Reported Pass Rate | 100% |

The authentication setup execution is excluded from
business scenario coverage.

The reported results are based on local implementation
and regression completion confirmations.

### 7.25 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CI-001 | Allow checkout progression with valid customer information | CI-001 | Covered |
| REQ-CI-002 | Prevent empty form submission and allow validation error dismissal | CI-002 | Covered |
| REQ-CI-003 | Require a first name before checkout progression | CI-003 | Covered |
| REQ-CI-004 | Require a last name before checkout progression | CI-004 | Covered |
| REQ-CI-005 | Require a postal code before checkout progression | CI-005 | Covered |
| REQ-CI-006 | Allow checkout cancellation without losing selected products | CI-006 | Covered |

Additional supporting requirements:

| Requirement | Supporting Test IDs |
|---|---|
| Preserve cart badge during checkout information submission | CI-001 to CI-005 |
| Allow recovery after invalid information submission | CI-002 to CI-005 |
| Preserve entered information after required-field validation | CI-002 to CI-005 |
| Allow checkout to restart after cancellation | CI-006 |

### 7.26 Framework Implementation

| File | Responsibility |
|---|---|
| pages/CheckoutInformationPage.ts | Checkout information locators and actions |
| test-data/customerFactory.ts | Typed dynamic customer data generation |
| fixtures/testFixtures.ts | Checkout Information and customer data fixtures |
| tests/checkout-information/checkout-information.spec.ts | Six independent checkout information scenarios |
| package.json | Faker.js development dependency declaration |
| package-lock.json | Locked dependency versions |
| pages/InventoryPage.ts | Reused inventory navigation and cart actions |
| pages/CartPage.ts | Reused shopping cart and checkout actions |
| components/ShoppingCart.ts | Reused cart link and badge locators |
| test-data/products.json | Reused expected product information |

### 7.27 Reusable Assertion Helpers

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve expected product information |
| verifyCartBadge() | Validate empty or populated cart badge state |
| verifyCartContents() | Validate expected cart products |
| verifyCheckoutInformationPage() | Validate checkout information page readiness |
| verifyCustomerInformation() | Validate actual input values |
| verifyEmptyForm() | Validate the initial empty form |
| verifyValidationError() | Validate exact error text and blocked navigation |
| verifyCheckoutOverview() | Validate successful checkout overview navigation |

The current helpers remain within their respective
test suite.

Cross-module helper consolidation may be considered
during final framework optimization.

### 7.28 Checkout Information Page Object Methods

| Method | Responsibility |
|---|---|
| fillFirstName() | Enter the customer first name |
| fillLastName() | Enter the customer last name |
| fillPostalCode() | Enter the customer postal code |
| fillInformation() | Populate all customer information fields |
| continueCheckout() | Submit checkout information |
| cancelCheckout() | Cancel checkout information submission |
| dismissError() | Dismiss the displayed validation error |

Page Objects encapsulate application interactions.

The test suite maintains the expected business results
and validation assertions.

### 7.29 Reporting and Debugging Enhancements

The checkout module includes structured test steps
and synthetic data attachments.

| Attachment | Description | Applicable Tests |
|---|---|---|
| Generated Customer Data | Original generated customer information | CI-001 to CI-006 |
| Submitted Invalid Customer Data | Customer information with an intentionally empty required field | CI-003 to CI-005 |

The report attachments support:

- Identification of the generated customer information.
- Investigation of failed form submissions.
- Verification of the intentionally missing field.
- Manual reproduction of data-related failures.
- Improved test execution transparency.

The report retains the submitted values but does not
automatically replay a failed randomized test with
the exact same generated data.

### 7.30 Refactoring and Optimization

- Introduced a CheckoutInformationPage Page Object.
- Introduced a typed customer data factory.
- Introduced Faker.js-based test data generation.
- Added checkoutInformationPage and customerData fixtures.
- Preserved all six previous custom fixtures.
- Reused existing inventory and shopping cart components.
- Reused centralized JSON product data.
- Extracted common checkout setup into test.beforeEach().
- Extracted reusable assertion helpers.
- Registered required-field tests through a typed configuration.
- Used Partial<CustomerData> for optional factory overrides.
- Used keyof CustomerData for valid field configuration.
- Used object spread to create invalid test data.
- Preserved the original valid customer data.
- Added test report attachments for debugging.
- Added validation error recovery testing.
- Added checkout cancellation and cart preservation testing.
- Avoided arbitrary hardcoded waits.
- Preserved all previous 26 business scenarios.
- Registered six new independent business scenarios.

### 7.31 Scope Limitations

- Whitespace-only input validation is not independently tested.
- Maximum and minimum input lengths are not independently tested.
- Special-character input validation is not independently tested.
- Unicode input validation is not independently tested.
- Invalid postal code format rejection is not tested.
- Five-digit postal codes represent generated test data,
  not a confirmed application format restriction.
- International postal code validation is not covered.
- Form value persistence across page reload is not covered.
- Customer form reset after checkout cancellation is not asserted.
- Checkout with an empty cart is not independently tested.
- Direct unauthorized checkout URL access is not covered.
- Payment information is not validated in this module.
- Subtotal, tax, and order total calculations remain planned.
- Order completion remains planned.
- Special-user checkout defects remain planned.
- Fixed-seed randomized test replay is not implemented.

---

## 8. Dependency Security and Faker.js Integration

### 8.1 Objective

Introduce dynamic test data generation without knowingly
retaining the dependency vulnerability identified during
Faker.js installation.

### 8.2 Dependency Configuration

| Property | Value |
|---|---|
| Package | @faker-js/faker |
| Initial Installed Version | 9.9.0 |
| Final Installed Version | 10.6.0 |
| Dependency Type | Development Dependency |
| Version Strategy | Exact Version Pinning |
| Security Verification | npm audit |

### 8.3 Identified Security Vulnerability

The initial Faker.js installation reported one
high-severity dependency vulnerability.

| Field | Details |
|---|---|
| Issue ID | TECH-DEP-001 |
| Vulnerable Package | @faker-js/faker |
| Initially Installed Version | 9.9.0 |
| Affected Version Range Reported by npm | 10.4.0 and earlier |
| Severity | High |
| Vulnerability Category | Arbitrary code execution |
| Affected Function | helpers.fake |
| Advisory ID | GHSA-qxc2-j82w-r537 |
| Resolution | Upgrade Faker.js to version 10.6.0 |
| Status | Resolved at the recorded audit |

Advisory reference:

https://github.com/advisories/GHSA-qxc2-j82w-r537

The vulnerability was identified through npm audit.

The project does not currently use helpers.fake().
No exploitation of the vulnerability was attempted.

This issue concerns the automation framework dependency,
not a confirmed defect in the SauceDemo application.

### 8.4 Initial Installation Command

```powershell
npm install --save-dev --save-exact @faker-js/faker@9.9.0
```

Observed installation result:

```text
added 1 package, and audited 8 packages in 4s

1 high severity vulnerability
```

The installation succeeded, but dependency security
verification identified a known vulnerability.

### 8.5 Vulnerability Investigation

Command:

```powershell
npm audit
```

Observed audit details:

```text
@faker-js/faker  <=10.4.0
Severity: high

Faker: helpers.fake exploitable into arbritary code execution

fix available via npm audit fix --force

Will install @faker-js/faker@10.6.0,
which is a breaking change

1 high severity vulnerability
```

The audit identified Faker.js as the affected dependency.

### 8.6 Resolution Strategy

Instead of executing an unrestricted forced audit fix,
the affected package was explicitly upgraded.

Executed command:

```powershell
npm install --save-dev --save-exact @faker-js/faker@10.6.0
```

Reasons for selecting a targeted upgrade:

- Directly address the identified vulnerable dependency.
- Avoid unnecessary changes to unrelated dependencies.
- Make the upgraded version explicit.
- Maintain reproducible dependency installation.
- Review compatibility after the major-version upgrade.
- Preserve the existing automation framework where possible.

The forced audit fix command was not used.

### 8.7 Observed Security Verification Result

```text
changed 1 package, and audited 8 packages in 1s

found 0 vulnerabilities
```

| Metric | Before Upgrade | After Upgrade |
|---|---:|---:|
| High Severity Vulnerabilities | 1 | 0 |
| Total Reported Vulnerabilities | 1 | 0 |
| Faker.js Version | 9.9.0 | 10.6.0 |

The recorded npm audit result reported zero known
vulnerabilities after the upgrade.

This result reflects the dependency tree and advisory
database available at the time of the audit.

It does not guarantee that future vulnerabilities
will not be discovered.

### 8.8 Compatibility Verification

The following checks were performed or confirmed
during the upgrade workflow:

| Verification | Command or Method | Result |
|---|---|---|
| Installed Faker version | npm ls @faker-js/faker | Confirmed |
| Dependency security | npm audit and installation audit | 0 vulnerabilities reported |
| TypeScript compatibility | npx tsc --noEmit | Confirmed |
| Runtime compatibility | Node.js Faker smoke check | Confirmed |
| Dynamic first name generation | faker.person.firstName() | Confirmed |
| Dynamic last name generation | faker.person.lastName() | Confirmed |
| Dynamic postal code generation | faker.location.zipCode() | Confirmed |
| Existing framework regression | npx playwright test | Completion reported |

The zero-vulnerability installation result was directly
observed in the shared terminal output.

The subsequent compatibility and regression results
are based on local completion confirmations.

### 8.9 Runtime Compatibility Command

```powershell
node -e "const { faker } = require('@faker-js/faker'); console.log({ firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: faker.location.zipCode('#####') });"
```

Illustrative output:

```text
{
  firstName: 'James',
  lastName: 'Smith',
  postalCode: '58321'
}
```

Actual generated values vary between executions.

### 8.10 Dependency Maintenance Policy

- Use exact package versions where appropriate.
- Commit package.json and package-lock.json together.
- Review dependency upgrade release notes.
- Execute npm audit periodically.
- Investigate identified security vulnerabilities.
- Avoid blindly executing npm audit fix --force.
- Verify TypeScript compilation after dependency changes.
- Verify runtime compatibility after major-version upgrades.
- Execute the complete regression suite after upgrades.
- Use npm ci for reproducible lockfile-based installations
  when configuring CI and Docker execution.

---

## 9. Consolidated Execution Summary

### 9.1 Module Execution Results

| Module | Business Scenarios | Chromium | Firefox | WebKit | Total Executions |
|---|---:|---:|---:|---:|---:|
| Authentication | 8 | 8 | 8 | 8 | 24 |
| Inventory and Sorting | 7 | 7 | 7 | 7 | 21 |
| Product Details | 5 | 5 | 5 | 5 | 15 |
| Shopping Cart | 6 | 6 | 6 | 6 | 18 |
| Checkout Information | 6 | 6 | 6 | 6 | 18 |
| **Total** | **32** | **32** | **32** | **32** | **96** |

### 9.2 Overall Regression Results

| Metric | Result |
|---|---:|
| Total Planned Business Scenarios | 45 |
| Total Automated Business Scenarios | 32 |
| Remaining Business Scenarios | 13 |
| Overall Automation Coverage | 71.11% |
| Completed Functional Modules | 5 |
| Browser Engines | 3 |
| Business Test Executions | 96 |
| Authentication Setup Executions | 1 |
| Total Reported Executions | 97 |
| Reported Passed Executions | 97 |
| Reported Failed Executions | 0 |
| Reported Pass Rate | 100% |

### 9.3 Execution Count Explanation

- Authentication: 8 scenarios x 3 browsers = 24 executions.
- Inventory and Sorting: 7 scenarios x 3 browsers = 21 executions.
- Product Details: 5 scenarios x 3 browsers = 15 executions.
- Shopping Cart: 6 scenarios x 3 browsers = 18 executions.
- Checkout Information: 6 scenarios x 3 browsers = 18 executions.
- Authentication setup: 1 execution.

Total business executions:

`24 + 21 + 15 + 18 + 18 = 96`

Total executions including authentication setup:

`96 + 1 = 97`

Authentication setup is a framework prerequisite and is not
counted as a business test scenario.

### 9.4 Execution Evidence

The execution results documented above are based on local
implementation and regression completion confirmations.

The complete final regression output and browser-specific
HTML report have not been independently reviewed for this
documentation update.

The following artifacts should be retained as execution evidence:

- Playwright HTML test reports.
- Terminal execution logs.
- Failure screenshots.
- Failure videos.
- Playwright traces.
- Generated customer data attachments.
- Submitted invalid customer data attachments.
- npm audit output.
- Git commit history.
- Future CI execution artifacts.

The recorded pass rate refers to the reported regression run.
It does not guarantee future execution success.

---

## 10. Test Execution Strategy

### 10.1 Browser Coverage

| Browser Engine | Authentication | Inventory | Product Details | Shopping Cart | Checkout Information |
|---|---|---|---|---|---|
| Chromium | Covered | Covered | Covered | Covered | Covered |
| Firefox | Covered | Covered | Covered | Covered | Covered |
| WebKit | Covered | Covered | Covered | Covered | Covered |

### 10.2 Playwright Project Configuration

| Project | Responsibility |
|---|---|
| setup | Generate authenticated storage state |
| chromium | Execute isolated authentication tests |
| firefox | Execute isolated authentication tests |
| webkit | Execute isolated authentication tests |
| chromium-authenticated | Execute authenticated business tests |
| firefox-authenticated | Execute authenticated business tests |
| webkit-authenticated | Execute authenticated business tests |

The authenticated browser projects depend on the
authentication setup project.

The generated authentication state is stored at:

`playwright/.auth/standard-user.json`

Authentication state files must remain excluded from
version control.

### 10.3 Test Isolation Strategy

- Authentication tests use fresh browser contexts.
- Authenticated business tests reuse the generated storage state.
- Each business test receives an independent browser context.
- Tests do not rely on another business test's cart contents.
- Each cart scenario establishes its own preconditions.
- Each checkout scenario independently prepares its cart.
- Expected empty cart state is validated before adding products.
- Cart changes are isolated within the current test context.
- Customer data is generated through a test-scoped fixture.
- Negative customer data is created without mutating valid data.
- No fixed business test execution order is required.

### 10.4 Test Classification

| Classification | Current Status |
|---|---|
| Functional Testing | Implemented |
| Positive Testing | Implemented |
| Negative Testing | Implemented |
| Smoke Testing | Implemented |
| Regression Testing | Implemented |
| Cross-Browser Testing | Implemented |
| JSON Data-Driven Testing | Implemented |
| Dynamic Test Data Generation | Implemented |
| Image Integrity Testing | Implemented |
| Navigation Testing | Implemented |
| State Transition Testing | Implemented |
| Cart Persistence Testing | Implemented |
| Mandatory Field Validation | Implemented |
| Error Dismissal Testing | Implemented |
| Error Recovery Testing | Implemented |
| Checkout Cancellation Testing | Implemented |
| Dependency Security Verification | Performed |
| Full Purchase E2E Workflow | Planned |
| Dedicated Defect Detection | Planned |
| API Testing | Outside current scope |
| Performance Testing | Outside current scope |
| Application Security Testing | Outside current scope |

### 10.5 Test Design Techniques

| Technique | Application |
|---|---|
| Positive Testing | Valid authentication, product navigation, and checkout submission |
| Negative Testing | Invalid credentials and missing mandatory checkout information |
| State Transition Testing | Add and Remove buttons, cart badge updates, and validation recovery |
| JSON Data-Driven Testing | Product and authentication baseline validation |
| Dynamic Data Generation | Faker-generated checkout customer information |
| Equivalence Partitioning | Empty and non-empty required-field input classes |
| Boundary-Oriented Checks | Empty cart, single item, and full six-product catalog |
| Requirement-Based Testing | Mapping business requirements to automated scenarios |
| Regression Testing | Re-execution of existing scenarios after framework changes |
| Recovery Testing | Successful checkout progression after correcting invalid input |

The project does not claim complete boundary value analysis
for checkout input length restrictions.

---

## 11. Framework Structure and Components

### 11.1 Page Objects

| File | Responsibility | Status |
|---|---|---|
| pages/LoginPage.ts | Authentication page locators and actions | Implemented |
| pages/InventoryPage.ts | Inventory, sorting, product navigation, and cart actions | Implemented |
| pages/ProductDetailsPage.ts | Product details, navigation, and cart controls | Implemented |
| pages/CartPage.ts | Shopping cart locators, product management, and checkout navigation | Implemented |
| pages/CheckoutInformationPage.ts | Checkout form, submission, cancellation, and error dismissal | Implemented |

### 11.2 Reusable Components

| File | Responsibility | Status |
|---|---|---|
| components/Menu.ts | Reusable application menu interactions | Implemented |
| components/ShoppingCart.ts | Reusable cart link, badge, and navigation | Implemented |

### 11.3 Test Data

| File | Responsibility | Status |
|---|---|---|
| test-data/users.json | Authentication test data | Implemented |
| test-data/products.json | Centralized product catalog and details data | Implemented |
| test-data/customerFactory.ts | Faker.js-generated customer information | Implemented |

Static JSON data provides expected application baselines.

Dynamic customer data provides synthetic form inputs.

### 11.4 Custom Fixtures

| Fixture | Responsibility | Status |
|---|---|---|
| loginPage | Provide LoginPage instance | Implemented |
| menu | Provide Menu component instance | Implemented |
| inventoryPage | Provide InventoryPage instance | Implemented |
| productDetailsPage | Provide ProductDetailsPage instance | Implemented |
| shoppingCart | Provide ShoppingCart component instance | Implemented |
| cartPage | Provide CartPage instance | Implemented |
| checkoutInformationPage | Provide CheckoutInformationPage instance | Implemented |
| customerData | Provide generated customer information | Implemented |

Total custom fixtures:

`8`

Custom fixture definitions:

`fixtures/testFixtures.ts`

### 11.5 Current Test Suites

| Test File | Business Scenarios |
|---|---:|
| Authentication test suite | 8 |
| tests/inventory/inventory.spec.ts | 7 |
| tests/product-details/product-details.spec.ts | 5 |
| tests/cart/cart.spec.ts | 6 |
| tests/checkout-information/checkout-information.spec.ts | 6 |
| tests/setup/auth.setup.ts | Authentication prerequisite |
| **Total Business Scenarios** | **32** |

Temporary inspection scripts are excluded from permanent
regression coverage.

### 11.6 Current Framework Directory Structure

```text
saucedemo-playwright-automation/
|
|-- components/
|   |-- Menu.ts
|   |-- ShoppingCart.ts
|
|-- pages/
|   |-- LoginPage.ts
|   |-- InventoryPage.ts
|   |-- ProductDetailsPage.ts
|   |-- CartPage.ts
|   |-- CheckoutInformationPage.ts
|
|-- fixtures/
|   |-- testFixtures.ts
|
|-- test-data/
|   |-- users.json
|   |-- products.json
|   |-- customerFactory.ts
|
|-- tests/
|   |-- auth/
|   |-- inventory/
|   |   |-- inventory.spec.ts
|   |-- product-details/
|   |   |-- product-details.spec.ts
|   |-- cart/
|   |   |-- cart.spec.ts
|   |-- checkout-information/
|   |   |-- checkout-information.spec.ts
|   |-- setup/
|       |-- auth.setup.ts
|
|-- docs/
|   |-- test-coverage.md
|
|-- playwright/
|   |-- .auth/
|       |-- standard-user.json
|
|-- playwright.config.ts
|-- tsconfig.json
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
```

The authentication storage state is generated locally
and must not be committed to the repository.

The directory structure represents the primary framework
files and does not include every generated artifact.

---

## 12. Test Execution Commands

Execute the following commands from the project root.

### 12.1 TypeScript Validation

```powershell
npx tsc --noEmit
```

Expected result:

No TypeScript compilation errors.

### 12.2 Complete Test Discovery

```powershell
npx playwright test --list
```

Expected discovery result:

```text
Total: 97 tests in 6 files
```

### 12.3 Complete Regression Suite

```powershell
npx playwright test
```

Expected successful execution:

```text
97 passed
```

### 12.4 Authentication Tests

```powershell
npx playwright test tests/auth --project=chromium --project=firefox --project=webkit
```

Expected business test executions: 24.

### 12.5 Inventory Tests

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 22, including authentication setup.

### 12.6 Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 16, including authentication setup.

### 12.7 Individual Product Details Scenario

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --grep PD-005 --headed
```

Expected executions: 2, including authentication setup.

### 12.8 Shopping Cart Tests

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 19, including authentication setup.

### 12.9 Shopping Cart Chromium Execution

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --headed
```

Expected executions: 7, including authentication setup.

### 12.10 Individual Shopping Cart Scenarios

CART-001:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-001 --headed
```

CART-002:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-002 --headed
```

CART-003:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-003 --headed
```

CART-004:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-004 --headed
```

CART-005:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-005 --headed
```

CART-006:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-006 --headed
```

Expected executions for each individual cart scenario:
2, including authentication setup.

### 12.11 Checkout Information Tests

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 19, including authentication setup.

### 12.12 Checkout Information Chromium Execution

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --headed
```

Expected executions: 7, including authentication setup.

### 12.13 Individual Checkout Information Scenarios

CI-001:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-001 --headed
```

CI-002:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-002 --headed
```

CI-003:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-003 --headed
```

CI-004:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-004 --headed
```

CI-005:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-005 --headed
```

CI-006:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-006 --headed
```

Expected executions for each individual checkout scenario:
2, including authentication setup.

### 12.14 Execute Smoke Tests

```powershell
npx playwright test --grep @smoke
```

### 12.15 Execute Regression Tests

```powershell
npx playwright test --grep @regression
```

### 12.16 Open HTML Test Report

```powershell
npx playwright show-report
```

The checkout information reports include generated
customer data attachments.

The required-field validation tests also include submitted
invalid customer data attachments.

### 12.17 Debug Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --debug
```

### 12.18 Debug Shopping Cart Tests

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --debug
```

### 12.19 Debug Checkout Information Tests

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --debug
```

### 12.20 Run Tests in UI Mode

```powershell
npx playwright test --ui
```

### 12.21 Application Locator Inspection

```powershell
npx playwright codegen --browser=chromium --target=playwright-test --test-id-attribute=data-test https://www.saucedemo.com
```

### 12.22 Verify Faker.js Installation

```powershell
npm ls @faker-js/faker
```

Expected installed version:

```text
@faker-js/faker@10.6.0
```

### 12.23 Dependency Security Audit

```powershell
npm audit
```

Last observed successful audit result:

```text
found 0 vulnerabilities
```

### 12.24 Faker.js Runtime Verification

```powershell
node -e "const { faker } = require('@faker-js/faker'); console.log({ firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: faker.location.zipCode('#####') });"
```

Expected execution counts assume that the current Playwright
project configuration and test registration remain unchanged.

---

## 13. Defect Tracking and Technical Issues

### 13.1 Application Defects

No confirmed application defect has been recorded within
the completed standard-user scenario scope.

Dedicated defect detection using special SauceDemo user
accounts remains planned.

Successful execution of the current scenarios does not
establish that the entire application is defect-free.

### 13.2 Resolved Automation and Dependency Issues

| Issue ID | Module | Issue | Resolution | Status |
|---|---|---|---|---|
| TECH-INV-001 | Inventory | TypeScript compilation errors associated with incomplete test file content | Restore complete imports, test data, and existing test scenarios | Resolved |
| TECH-PD-001 | Product Details | Strict mode violation caused by multiple matching product name elements during inspection | Add URL, page availability, and unique element count assertions | Resolved |
| TECH-DEP-001 | Checkout Information | High-severity Faker.js dependency vulnerability | Upgrade Faker.js from 9.9.0 to 10.6.0 and verify compatibility | Resolved at recorded audit |

### 13.3 TECH-INV-001 - TypeScript Compilation Errors

Observed symptoms:

- Missing test and expect declarations.
- Missing product dataset references.
- Implicit any type errors.
- Multiple TypeScript compilation errors.

Likely root cause:

The test file contained incomplete implementation content
after a code replacement operation.

Resolution:

- Restore the complete test file.
- Restore required imports and test data.
- Preserve previously implemented scenarios.
- Execute TypeScript validation.
- Execute regression tests.

### 13.4 TECH-PD-001 - Strict Mode Violation

Observed symptoms:

- Product name locator resolved to six elements.
- The product details inspection test failed.
- Inventory page elements matched the product name locator.

Likely root cause:

The inspection attempted to access product details elements
before the destination page was fully ready.

Resolution:

- Verify the destination URL.
- Verify the Back to products button.
- Verify unique product element counts.
- Verify inventory readiness after navigating back.
- Re-execute the product inspection.

Observed inspection result after the fix:

`2 passed (4.9s)`

### 13.5 TECH-DEP-001 - Faker.js Dependency Vulnerability

Observed symptoms:

- Faker.js 9.9.0 installation completed successfully.
- npm reported one high-severity vulnerability.
- npm audit identified @faker-js/faker as the affected package.
- The suggested automatic fix required a major-version upgrade.

Root cause:

The initially installed dependency version was included
in the affected version range reported by npm audit.

Resolution:

- Investigate the vulnerability using npm audit.
- Identify the affected dependency.
- Avoid blindly executing npm audit fix --force.
- Explicitly upgrade Faker.js to version 10.6.0.
- Verify the dependency installation.
- Verify the audit result.
- Verify TypeScript compilation.
- Verify Node.js runtime compatibility.
- Verify synthetic customer data generation.
- Execute the regression suite.

Observed security result:

`found 0 vulnerabilities`

Reference:

https://github.com/advisories/GHSA-qxc2-j82w-r537

No application-level defect is claimed from this
dependency security issue.

### 13.6 Shopping Cart Implementation Considerations

- Inventory and product details pages use different cart button
  test IDs.
- Inventory and cart Remove buttons use product-specific test IDs.
- Product details uses generic add-to-cart and remove test IDs.
- Cart badge absence is used to validate the empty cart state.
- Product-specific buttons are located within their respective
  product cards or cart items.
- Cart item identity is based on exact product name matching.
- Previous Product Details tests remain compatible with the
  shared ShoppingCart component.

No additional automation failure was reported during the
Phase 4 implementation confirmation.

### 13.7 Checkout Information Implementation Considerations

- Checkout fields require independently verified expected errors.
- Negative data must preserve valid values in unrelated fields.
- Invalid customer data must not mutate the original customer data.
- Mandatory field validation is distinct from format validation.
- Dynamic test data generation does not guarantee unique values.
- Generated postal codes are maintained as strings.
- Error recovery is verified through successful navigation.
- Checkout cancellation is verified through cart preservation.
- Checkout Overview business calculations are not part of
  the Checkout Information module.

No additional checkout test implementation failure was
reported after resolving the Faker.js dependency issue.

### 13.8 Preventive Measures

- Verify application locators before implementation.
- Verify destination URLs before accessing page-specific elements.
- Use scoped and unique locators.
- Avoid arbitrary hardcoded waits.
- Preserve existing scenarios during refactoring.
- Validate TypeScript before test execution.
- Execute cross-browser regression after changes.
- Use traces, screenshots, and videos for failure analysis.
- Use centralized expected test data.
- Verify cart preconditions before checkout.
- Avoid dependencies between business test scenarios.
- Attach generated data for failure investigation.
- Preserve original customer data during negative testing.
- Pin dependency versions where appropriate.
- Maintain the package lockfile.
- Review security audit findings.
- Verify compatibility after major dependency upgrades.
- Retain execution evidence for defect investigation.

Automation implementation errors, dependency vulnerabilities,
and confirmed application defects are tracked separately.

---

## 14. Framework Implementation Status

| Feature | Status |
|---|---|
| Playwright and TypeScript Setup | Implemented |
| Page Object Model | Implemented |
| Reusable Menu Component | Implemented |
| Reusable Shopping Cart Component | Implemented |
| JSON Data-Driven Testing | Implemented |
| Faker.js Integration | Implemented |
| Customer Data Factory | Implemented |
| Custom Fixtures | Implemented |
| Dynamic Customer Data Fixture | Implemented |
| Authentication Storage State | Implemented |
| Cross-Browser Execution | Implemented |
| Parallel Execution Configuration | Implemented |
| Smoke and Regression Tags | Implemented |
| Reusable Assertion Helpers | Implemented |
| Dynamic Product Locators | Implemented |
| Product Image Integrity Validation | Implemented |
| Cart State Transition Testing | Implemented |
| Cart Persistence Testing | Implemented |
| Shopping Cart Automation | Implemented |
| Checkout Information Automation | Implemented |
| Data-Driven Required-Field Validation | Implemented |
| Checkout Error Recovery Testing | Implemented |
| Checkout Cancellation Testing | Implemented |
| Generated Test Data Attachments | Implemented |
| Dependency Version Pinning | Implemented for Faker.js |
| Dependency Security Audit | Performed |
| Playwright HTML Reporting | Implemented |
| Failure Screenshots | Implemented |
| Failure Videos | Implemented |
| Failure Traces | Implemented |
| Git Version Control | Implemented |
| Test Coverage Documentation | Implemented and maintained |
| Requirement Traceability Matrix | Implemented for completed modules |
| Checkout Overview Automation | Planned |
| Order Completion Automation | Planned |
| Complete Purchase E2E Workflow | Planned |
| Allure Reporting | Planned |
| GitHub Actions CI/CD Customization | Planned |
| GitHub Pages Report Publishing | Planned |
| Docker Integration | Planned |
| Dedicated Defect Detection Suite | Planned |
| Final Portfolio Documentation | Planned |

---

## 15. Remaining Scope and Next Milestone

### 15.1 Remaining Functional Modules

| Module | Remaining Scenarios | Status |
|---|---:|---|
| Checkout Overview and Completion | 6 | Planned |
| Menu, Navigation and Defect Detection | 7 | Planned |
| **Total Remaining** | **13** | **Planned** |

### 15.2 Completed Milestones

| Phase | Module | Completed Scenarios | Status |
|---|---|---:|---|
| Phase 1 | Authentication | 8/8 | Completed |
| Phase 2 | Inventory and Sorting | 7/7 | Completed |
| Phase 3 | Product Details | 5/5 | Completed |
| Phase 4 | Shopping Cart | 6/6 | Completed |
| Phase 5 | Checkout Information | 6/6 | Completed |

### 15.3 Current Milestone

Phase 5 - Checkout Information

- All six planned business scenarios implemented.
- CheckoutInformationPage Page Object implemented.
- Faker.js integration completed.
- Customer data factory implemented.
- Dynamic customer data fixture implemented.
- Checkout Information fixture implemented.
- Common checkout preconditions implemented.
- Centralized JSON product data reused.
- Valid checkout information submission validated.
- Empty form validation implemented.
- Individual mandatory field validation implemented.
- Data-driven negative testing implemented.
- Validation error dismissal implemented.
- Error recovery testing implemented.
- Checkout cancellation implemented.
- Cart preservation validated.
- Generated customer data attachments implemented.
- Dependency vulnerability identified and resolved.
- Faker.js upgraded from 9.9.0 to 10.6.0.
- Zero vulnerabilities reported after the dependency upgrade.
- Compatibility verification confirmed.
- Cross-browser regression completion reported.
- Requirement traceability updated.
- Previous 26 business scenarios preserved.
- Phase 5 Learning Handbook pending.

### 15.4 Learning Documentation

| Learning Handbook | Status |
|---|---|
| Phase 1 - Authentication | Completed |
| Phase 2 - Inventory and Sorting | Completed |
| Phase 3 - Product Details | Completed |
| Phase 4 - Shopping Cart | Completed |
| Phase 5 - Checkout Information | Pending |
| Phase 6 - Checkout Overview and Completion | Planned |
| Phase 7 - Menu, Navigation and Defect Detection | Planned |

### 15.5 Next Milestone

Phase 6 - Checkout Overview and Completion

The next module will focus on checkout overview validation,
product information, financial calculations, order completion,
and the complete purchase workflow.

Planned implementation areas:

- Checkout Overview Page Object.
- Checkout Complete Page Object.
- Additional custom fixtures.
- Reuse of the existing Faker customer factory.
- Checkout overview product validation.
- Payment and shipping information validation.
- Item subtotal calculation.
- Tax calculation validation.
- Final order total validation.
- Checkout overview cancellation.
- Successful order completion.
- Order confirmation validation.
- Post-purchase cart state validation.
- Back Home navigation.
- Cross-browser regression testing.

Exact scenario allocation, expected financial rules,
application locators, and behavior will be verified
before implementation.

### 15.6 Final Framework Milestones

After completing the functional automation modules,
the following framework enhancements remain:

- Allure reporting integration.
- GitHub Actions CI/CD workflow customization.
- GitHub Pages report publishing.
- Docker execution support.
- Dedicated defect detection documentation.
- Final dependency security verification.
- Final framework optimization.
- Final regression execution.
- Professional README documentation.
- Final portfolio presentation.

---

**Document Status:** In Progress

**Latest Completed Functional Phase:** Phase 5 - Checkout Information

**Completed Functional Modules:** 5 out of 7

**Completed Business Scenarios:** 32 out of 45

**Remaining Business Scenarios:** 13

**Overall Planned Scenario Automation Coverage:** 71.11%

**Reported Full Regression Executions:** 97

**Installed Faker.js Version:** 10.6.0

**Last Observed npm Audit Vulnerabilities:** 0

**Maintenance Policy:** Update this document after every
completed functional module and major framework enhancement.
