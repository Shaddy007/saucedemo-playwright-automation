# Test Coverage and Requirement Traceability

## 1. Project Overview

| Field | Details |
|---|---|
| Project Name | SauceDemo E-commerce E2E Test Automation |
| Application Under Test | https://www.saucedemo.com |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Architecture | Page Object Model (POM) |
| Test Data | JSON-based centralized test data |
| Authentication Strategy | Playwright Storage State |
| Browser Coverage | Chromium, Firefox, WebKit |
| Execution Strategy | Cross-browser and parallel execution |
| Reporting | Playwright HTML Reporter |
| Current Phase | Phase 4 - Shopping Cart |

### Objective

The objective of this project is to build a scalable, maintainable,
and portfolio-ready end-to-end test automation framework covering
critical e-commerce workflows.

The framework focuses on functional validation, regression testing,
cross-browser compatibility, reusable architecture, data-driven
testing, and defect detection.

---

## 2. Overall Test Coverage Summary

| Module | Planned | Automated | Remaining | Coverage | Status |
|---|---:|---:|---:|---:|---|
| Authentication | 8 | 8 | 0 | 100% | Completed |
| Inventory and Sorting | 7 | 7 | 0 | 100% | Completed |
| Product Details | 5 | 5 | 0 | 100% | Completed |
| Shopping Cart | 6 | 6 | 0 | 100% | Completed |
| Checkout Information | 6 | 0 | 6 | 0% | Planned |
| Checkout Overview and Completion | 6 | 0 | 6 | 0% | Planned |
| Menu, Navigation and Defect Detection | 7 | 0 | 7 | 0% | Planned |
| **Total** | **45** | **26** | **19** | **57.78%** | **In Progress** |

### 2.1 Coverage Calculation

- Total planned business scenarios: 45
- Total automated business scenarios: 26
- Remaining business scenarios: 19
- Overall planned scenario automation coverage: 57.78%
- Completed functional modules: 4 out of 7

Formula:

`Automation Coverage = (Automated Scenarios / Planned Scenarios) x 100`

`Automation Coverage = (26 / 45) x 100 = 57.78%`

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

The centralized products.json file contains the following
properties for each product:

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

The product details test suite was refactored to reduce repeated
assertion logic while maintaining the existing scenario coverage.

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
- Multi-product cart management is not covered in this module.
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

All six products are added to the shopping cart.

Validation coverage:

- Verify the initial empty cart.
- Verify the initial Add to cart button for each product.
- Add products individually.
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

Expected product quantity:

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

All six products are initially added to the shopping cart.

Validation coverage:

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

Expected final cart contents:

| Product | Expected State |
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
- Checkout information and order completion remain planned.
- Special-user cart defects remain part of planned defect testing.
- Product-level iterations are reported as test steps rather than
  independently registered business test cases.

---

## 7. Consolidated Execution Summary

### 7.1 Module Execution Results

| Module | Business Scenarios | Chromium | Firefox | WebKit | Total Executions |
|---|---:|---:|---:|---:|---:|
| Authentication | 8 | 8 | 8 | 8 | 24 |
| Inventory and Sorting | 7 | 7 | 7 | 7 | 21 |
| Product Details | 5 | 5 | 5 | 5 | 15 |
| Shopping Cart | 6 | 6 | 6 | 6 | 18 |
| **Total** | **26** | **26** | **26** | **26** | **78** |

### 7.2 Overall Regression Results

| Metric | Result |
|---|---:|
| Total Planned Business Scenarios | 45 |
| Total Automated Business Scenarios | 26 |
| Remaining Business Scenarios | 19 |
| Overall Automation Coverage | 57.78% |
| Completed Functional Modules | 4 |
| Browser Engines | 3 |
| Business Test Executions | 78 |
| Authentication Setup Executions | 1 |
| Total Reported Executions | 79 |
| Reported Passed Executions | 79 |
| Reported Failed Executions | 0 |
| Reported Pass Rate | 100% |

### 7.3 Execution Count Explanation

- Authentication: 8 scenarios x 3 browsers = 24 executions.
- Inventory and Sorting: 7 scenarios x 3 browsers = 21 executions.
- Product Details: 5 scenarios x 3 browsers = 15 executions.
- Shopping Cart: 6 scenarios x 3 browsers = 18 executions.
- Authentication setup: 1 execution.

Total business executions:

`24 + 21 + 15 + 18 = 78`

Total executions including authentication setup:

`78 + 1 = 79`

Authentication setup is a framework prerequisite and is not
counted as a business test scenario.

### 7.4 Execution Evidence

The execution results documented above are based on local
implementation and regression completion confirmations.

The complete final regression output has not been independently
reviewed for this documentation update.

The following artifacts should be retained as execution evidence:

- Playwright HTML test reports.
- Terminal execution logs.
- Failure screenshots.
- Failure videos.
- Playwright traces.
- Git commit history.
- Future CI execution artifacts.

The recorded pass rate refers to the reported regression run.
It does not represent a guarantee of future execution success.

---

## 8. Test Execution Strategy

### 8.1 Browser Coverage

| Browser Engine | Authentication | Inventory | Product Details | Shopping Cart |
|---|---|---|---|---|
| Chromium | Covered | Covered | Covered | Covered |
| Firefox | Covered | Covered | Covered | Covered |
| WebKit | Covered | Covered | Covered | Covered |

### 8.2 Playwright Project Configuration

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

### 8.3 Test Isolation Strategy

- Authentication tests use fresh browser contexts.
- Authenticated business tests reuse the generated storage state.
- Each business test receives an independent browser context.
- Tests do not rely on another business test's cart contents.
- Each cart scenario establishes its own preconditions.
- Expected empty cart state is validated before adding products.
- Cart changes are isolated within the current test context.
- No fixed business test execution order is required.

### 8.4 Test Classification

| Classification | Current Status |
|---|---|
| Functional Testing | Implemented |
| Positive Testing | Implemented |
| Negative Testing | Implemented |
| Smoke Testing | Implemented |
| Regression Testing | Implemented |
| Cross-Browser Testing | Implemented |
| Data-Driven Testing | Implemented |
| Image Integrity Testing | Implemented |
| Navigation Testing | Implemented |
| State Transition Testing | Implemented |
| Cart Persistence Testing | Implemented |
| Full Purchase E2E Workflow | Planned |
| Dedicated Defect Detection | Planned |
| API Testing | Outside current scope |
| Performance Testing | Outside current scope |
| Security Testing | Outside current scope |

### 8.5 Test Design Techniques

| Technique | Application |
|---|---|
| Positive Testing | Valid login, product navigation, and cart operations |
| Negative Testing | Invalid login and missing authentication fields |
| State Transition Testing | Add and Remove button transitions and cart badge updates |
| Data-Driven Testing | JSON-based product and authentication validation |
| Boundary-Oriented Checks | Empty cart, single item, and full six-product catalog |
| Requirement-Based Testing | Mapping business requirements to automated scenarios |
| Regression Testing | Re-execution of existing scenarios after framework changes |

---

## 9. Framework Structure and Components

### 9.1 Page Objects

| File | Responsibility | Status |
|---|---|---|
| pages/LoginPage.ts | Authentication page locators and actions | Implemented |
| pages/InventoryPage.ts | Inventory, sorting, product navigation, and cart actions | Implemented |
| pages/ProductDetailsPage.ts | Product details, navigation, and cart controls | Implemented |
| pages/CartPage.ts | Shopping cart locators, product management, and checkout navigation | Implemented |

### 9.2 Reusable Components

| File | Responsibility | Status |
|---|---|---|
| components/Menu.ts | Reusable application menu interactions | Implemented |
| components/ShoppingCart.ts | Reusable cart link, badge, and navigation | Implemented |

### 9.3 Test Data

| File | Responsibility | Status |
|---|---|---|
| test-data/users.json | Authentication test data | Implemented |
| test-data/products.json | Centralized product catalog and details data | Implemented |
| Dynamic Checkout Data | Faker.js-generated customer information | Planned |

### 9.4 Custom Fixtures

| Fixture | Responsibility | Status |
|---|---|---|
| loginPage | Provide LoginPage instance | Implemented |
| menu | Provide Menu component instance | Implemented |
| inventoryPage | Provide InventoryPage instance | Implemented |
| productDetailsPage | Provide ProductDetailsPage instance | Implemented |
| shoppingCart | Provide ShoppingCart component instance | Implemented |
| cartPage | Provide CartPage instance | Implemented |

Custom fixture definitions:

`fixtures/testFixtures.ts`

### 9.5 Current Test Suites

| Test File | Business Scenarios |
|---|---:|
| Authentication test suite | 8 |
| tests/inventory/inventory.spec.ts | 7 |
| tests/product-details/product-details.spec.ts | 5 |
| tests/cart/cart.spec.ts | 6 |
| tests/setup/auth.setup.ts | Authentication prerequisite |
| **Total Business Scenarios** | **26** |

Temporary inspection scripts are excluded from permanent
regression coverage.

### 9.6 Current Framework Directory Structure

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
|
|-- fixtures/
|   |-- testFixtures.ts
|
|-- test-data/
|   |-- users.json
|   |-- products.json
|
|-- tests/
|   |-- auth/
|   |-- inventory/
|   |   |-- inventory.spec.ts
|   |-- product-details/
|   |   |-- product-details.spec.ts
|   |-- cart/
|   |   |-- cart.spec.ts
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

## 10. Test Execution Commands

Execute the following commands from the project root.

### 10.1 TypeScript Validation

```powershell
npx tsc --noEmit
```

Expected result:

No TypeScript compilation errors.

### 10.2 Complete Test Discovery

```powershell
npx playwright test --list
```

Expected discovery result:

```text
Total: 79 tests in 5 files
```

### 10.3 Complete Regression Suite

```powershell
npx playwright test
```

Expected successful execution:

```text
79 passed
```

### 10.4 Authentication Tests

```powershell
npx playwright test tests/auth --project=chromium --project=firefox --project=webkit
```

Expected business test executions: 24.

### 10.5 Inventory Tests

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 22, including authentication setup.

### 10.6 Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 16, including authentication setup.

### 10.7 Individual Product Details Scenario

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --grep PD-005 --headed
```

Expected executions: 2, including authentication setup.

### 10.8 Shopping Cart Tests

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 19, including authentication setup.

### 10.9 Shopping Cart Chromium Execution

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --headed
```

Expected executions: 7, including authentication setup.

### 10.10 Individual Shopping Cart Scenarios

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

### 10.11 Execute Smoke Tests

```powershell
npx playwright test --grep @smoke
```

### 10.12 Execute Regression Tests

```powershell
npx playwright test --grep @regression
```

### 10.13 Open HTML Test Report

```powershell
npx playwright show-report
```

### 10.14 Debug Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --debug
```

### 10.15 Debug Shopping Cart Tests

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --debug
```

### 10.16 Run Tests in UI Mode

```powershell
npx playwright test --ui
```

### 10.17 Application Locator Inspection

```powershell
npx playwright codegen --browser=chromium --target=playwright-test --test-id-attribute=data-test https://www.saucedemo.com
```

Expected execution counts assume that the current Playwright
project configuration and test registration remain unchanged.

---

## 11. Defect Tracking and Technical Issues

### 11.1 Application Defects

No confirmed application defect has been recorded within
the completed standard-user scenario scope.

Dedicated defect detection using special SauceDemo user
accounts remains planned.

Successful execution of the current scenarios does not
establish that the entire application is defect-free.

### 11.2 Resolved Automation Issues

| Issue ID | Module | Issue | Resolution | Status |
|---|---|---|---|---|
| TECH-INV-001 | Inventory | TypeScript compilation errors associated with incomplete test file content | Restore complete imports, test data, and existing test scenarios | Resolved |
| TECH-PD-001 | Product Details | Strict mode violation caused by multiple matching product name elements during inspection | Add URL, page availability, and unique element count assertions before accessing product details | Resolved |

### 11.3 TECH-INV-001 - TypeScript Compilation Errors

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

### 11.4 TECH-PD-001 - Strict Mode Violation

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

### 11.5 Shopping Cart Implementation Considerations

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

### 11.6 Preventive Measures

- Verify application locators before implementation.
- Verify destination URLs before accessing page-specific elements.
- Use scoped and unique locators.
- Avoid arbitrary hardcoded waits.
- Preserve existing scenarios during refactoring.
- Validate TypeScript before test execution.
- Execute cross-browser regression after changes.
- Use traces, screenshots, and videos for failure analysis.
- Use centralized expected test data.
- Verify cart preconditions before performing cart operations.
- Avoid dependencies between business test scenarios.
- Retain execution evidence for defect investigation.

Automation implementation errors are tracked separately
from confirmed application defects.

---

## 12. Framework Implementation Status

| Feature | Status |
|---|---|
| Playwright and TypeScript Setup | Implemented |
| Page Object Model | Implemented |
| Reusable Menu Component | Implemented |
| Reusable Shopping Cart Component | Implemented |
| JSON Data-Driven Testing | Implemented |
| Custom Fixtures | Implemented |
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
| Playwright HTML Reporting | Implemented |
| Failure Screenshots | Implemented |
| Failure Videos | Implemented |
| Failure Traces | Implemented |
| Git Version Control | Implemented |
| Test Coverage Documentation | Implemented and maintained |
| Requirement Traceability Matrix | Implemented for completed modules |
| Faker.js Integration | Planned |
| Checkout Information Automation | Planned |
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

## 13. Remaining Scope and Next Milestone

### 13.1 Remaining Functional Modules

| Module | Remaining Scenarios | Status |
|---|---:|---|
| Checkout Information | 6 | Planned |
| Checkout Overview and Completion | 6 | Planned |
| Menu, Navigation and Defect Detection | 7 | Planned |
| **Total Remaining** | **19** | **Planned** |

### 13.2 Completed Milestones

| Phase | Module | Completed Scenarios | Status |
|---|---|---:|---|
| Phase 1 | Authentication | 8/8 | Completed |
| Phase 2 | Inventory and Sorting | 7/7 | Completed |
| Phase 3 | Product Details | 5/5 | Completed |
| Phase 4 | Shopping Cart | 6/6 | Completed |

### 13.3 Current Milestone

Phase 4 - Shopping Cart

- All six planned business scenarios implemented.
- Reusable ShoppingCart component implemented.
- CartPage Page Object implemented.
- InventoryPage extended.
- ProductDetailsPage refactored.
- Custom fixtures extended.
- Centralized product data reused.
- Single and multiple product additions validated.
- Incremental cart badge updates validated.
- Cart product information and quantities validated.
- Individual and complete product removal validated.
- Empty cart behavior validated.
- Continue Shopping navigation validated.
- Cart persistence after page reload validated.
- Cross-browser regression completion reported.
- Requirement traceability updated.
- Previous 20 business scenarios preserved.
- Phase 4 Learning Handbook pending.

### 13.4 Learning Documentation

| Learning Handbook | Status |
|---|---|
| Phase 1 - Authentication | Completed |
| Phase 2 - Inventory and Sorting | Completed |
| Phase 3 - Product Details | Completed |
| Phase 4 - Shopping Cart | Pending |
| Phase 5 - Checkout Information | Planned |
| Phase 6 - Checkout Overview and Completion | Planned |
| Phase 7 - Menu, Navigation and Defect Detection | Planned |

### 13.5 Next Milestone

Phase 5 - Checkout Information

The next module will focus on checkout information,
mandatory field validation, dynamic customer test data
using Faker.js, and navigation to the checkout overview.

Planned implementation areas:

- Checkout Information Page Object.
- Checkout-related custom fixtures.
- Dynamic customer test data generation.
- Valid checkout information submission.
- Missing mandatory field validation.
- Checkout cancellation.
- Checkout overview navigation.
- Cross-browser regression testing.

Exact scenario details, application locators, and expected
behavior will be verified before implementation.

### 13.6 Final Framework Milestones

After completing the functional automation modules, the
following framework enhancements remain:

- Allure reporting integration.
- GitHub Actions CI/CD workflow customization.
- GitHub Pages report publishing.
- Docker execution support.
- Dedicated defect detection documentation.
- Final regression execution.
- Professional README documentation.
- Final portfolio presentation.

---

**Document Status:** In Progress

**Latest Completed Functional Phase:** Phase 4 - Shopping Cart

**Completed Functional Modules:** 4 out of 7

**Completed Business Scenarios:** 26 out of 45

**Remaining Business Scenarios:** 19

**Overall Planned Scenario Automation Coverage:** 57.78%

**Reported Full Regression Executions:** 79

**Maintenance Policy:** Update this document after every
completed functional module and major framework enhancement.
