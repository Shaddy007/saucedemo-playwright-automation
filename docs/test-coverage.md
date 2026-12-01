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
| Current Phase | Phase 6 - Checkout Overview and Order Completion |

### 1.1 Objective

Build a scalable, maintainable, and portfolio-ready end-to-end
test automation framework covering critical e-commerce workflows.

The framework focuses on functional validation, regression testing,
cross-browser compatibility, reusable architecture, data-driven
testing, dynamic test data generation, financial calculation
validation, dependency security, and defect detection.

### 1.2 Application Scope

- Authentication and authorization.
- Product inventory and sorting.
- Product details.
- Shopping cart management.
- Checkout information.
- Checkout overview.
- Financial calculations.
- Order completion.
- Application menu and navigation.
- Dedicated defect detection.

---

## 2. Overall Test Coverage Summary

| Module | Planned | Automated | Remaining | Coverage | Status |
|---|---:|---:|---:|---:|---|
| Authentication | 8 | 8 | 0 | 100% | Completed |
| Inventory and Sorting | 7 | 7 | 0 | 100% | Completed |
| Product Details | 5 | 5 | 0 | 100% | Completed |
| Shopping Cart | 6 | 6 | 0 | 100% | Completed |
| Checkout Information | 6 | 6 | 0 | 100% | Completed |
| Checkout Overview and Completion | 6 | 6 | 0 | 100% | Completed |
| Menu, Navigation and Defect Detection | 7 | 0 | 7 | 0% | Planned |
| **Total** | **45** | **38** | **7** | **84.44%** | **In Progress** |

### 2.1 Coverage Calculation

- Total planned business scenarios: 45.
- Total automated business scenarios: 38.
- Remaining business scenarios: 7.
- Completed functional modules: 6 out of 7.
- Overall planned scenario automation coverage: 84.44%.

Formula:

`Automation Coverage = (Automated Scenarios / Planned Scenarios) x 100`

`Automation Coverage = (38 / 45) x 100 = 84.44%`

Coverage represents automated scenarios against the planned
project scope.

It does not represent source code coverage or complete
application functionality coverage.

---

## 3. Module 1 - Authentication

### 3.1 Objective

Validate successful authentication, invalid login attempts,
mandatory field validation, logout functionality, unauthorized
access prevention, and error dismissal.

### 3.2 Preconditions

- SauceDemo is accessible.
- Demonstration credentials are available.
- Authentication tests execute in fresh browser contexts.
- Authentication tests do not depend on authenticated storage state.

### 3.3 Test Scenario Coverage

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| AUTH-001 | Login with valid credentials | User is redirected to inventory | Passed |
| AUTH-002 | Login with a locked-out user | Appropriate locked-out error appears | Passed |
| AUTH-003 | Login with an incorrect password | Authentication error appears | Passed |
| AUTH-004 | Login with an empty username | Username validation error appears | Passed |
| AUTH-005 | Login with an empty password | Password validation error appears | Passed |
| AUTH-006 | Verify logout functionality | User returns to the login page | Passed |
| AUTH-007 | Access protected inventory without authentication | Unauthorized access is prevented | Passed |
| AUTH-008 | Verify error message dismissal | Authentication error is dismissed | Passed |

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
| Reported Business Executions | 24 |
| Reported Passed Executions | 24 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |

### 3.6 Framework Implementation

- LoginPage Page Object.
- Reusable Menu component.
- Centralized authentication test data.
- Custom Playwright fixtures.
- Positive and negative authentication testing.
- Web-first assertions.
- Independent browser contexts.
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
| REQ-AUTH-008 | Allow dismissal of authentication errors | AUTH-008 | Covered |

### 3.8 Scope Limitations

- User registration.
- Password reset.
- Account recovery.
- Multi-factor authentication.
- Session expiration.
- Concurrent session management.
- Authentication API testing.
- Security penetration testing.
- Protected-page access after logout as a separate scenario.

---

## 4. Module 2 - Inventory and Sorting

### 4.1 Objective

Validate product availability, catalog accuracy, product image
integrity, alphabetical sorting, and numerical price sorting.

### 4.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- The inventory page is accessible.
- Expected product information is available in products.json.

### 4.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Expected Result | Status |
|---|---|---|---|---|
| INV-001 | Verify inventory product count | High | All six products are displayed | Passed |
| INV-002 | Verify product names and prices | High | Product information matches expected data | Passed |
| INV-003 | Verify product images | Medium | Correct images are visible and loaded | Passed |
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

The expected catalog is maintained as a static baseline.

### 4.5 Inventory Locators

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

Inventory URL:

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

- Verify exactly one expected product card.
- Verify exactly one product image.
- Verify image visibility.
- Verify image source against expected data.
- Verify alternative text.
- Verify image loading completion.
- Verify positive natural image width.
- Verify positive natural image height.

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
| Reported Business Executions | 21 |
| Reported Passed Executions | 21 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |

### 4.10 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-INV-001 | Display the complete product catalog | INV-001 | Covered |
| REQ-INV-002 | Display accurate product names and prices | INV-002 | Covered |
| REQ-INV-003 | Display correct and successfully loaded images | INV-003 | Covered |
| REQ-INV-004 | Support ascending alphabetical sorting | INV-004 | Covered |
| REQ-INV-005 | Support descending alphabetical sorting | INV-005 | Covered |
| REQ-INV-006 | Support ascending numerical price sorting | INV-006 | Covered |
| REQ-INV-007 | Support descending numerical price sorting | INV-007 | Covered |

### 4.11 Refactoring and Optimization

- Centralized product data in JSON.
- Reusable InventoryPage Page Object.
- Exact product identification using scoped locators.
- TypeScript union type for sorting options.
- Typed sorting scenario configuration.
- Data-driven sorting test registration.
- Independent expected sorting sequences.
- Opposite initial sorting state validation.
- Product integrity validation after price sorting.
- Reusable reporting steps using test.step().
- Preservation of all seven original scenarios.

### 4.12 Scope Limitations

- Inventory management and stock updates.
- Product creation, modification, and deletion.
- Product search and filtering.
- Pagination.
- Independent equal-price tie ordering validation.
- Pixel-level visual image comparison.

Image source expectations may require maintenance after
application asset changes.

---

## 5. Module 3 - Product Details

### 5.1 Objective

Validate product details navigation, product information
accuracy, back navigation, and cart functionality directly
from individual product details pages.

### 5.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- The inventory page is accessible.
- All six expected products are available.
- Expected product information is available in products.json.
- The shopping cart is initially empty for cart testing.

### 5.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| PD-001 | Open product details by clicking product name | High | Smoke, Regression | Correct details page opens | Passed |
| PD-002 | Open product details by clicking product image | High | Regression | Correct details page opens | Passed |
| PD-003 | Verify product name, description, price and image | High | Regression | Product information matches expected data | Passed |
| PD-004 | Verify navigation back to inventory | High | Regression | Complete inventory page is restored | Passed |
| PD-005 | Verify add and remove product from product details | High | Smoke, Regression | Cart badge and buttons update correctly | Passed |

### 5.4 Product-Level Coverage

| Product | PD-001 | PD-002 | PD-003 | PD-004 | PD-005 |
|---|---|---|---|---|---|
| Sauce Labs Backpack | Passed | Passed | Passed | Passed | Passed |
| Sauce Labs Bike Light | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Bolt T-Shirt | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Fleece Jacket | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Onesie | N/A | N/A | Passed | Passed | Passed |
| Test.allTheThings() T-Shirt (Red) | N/A | N/A | Passed | Passed | Passed |

PD-001 and PD-002 use Sauce Labs Backpack as the
representative navigation product.

PD-003, PD-004, and PD-005 validate all six products.

N/A indicates that a product is outside the specific
scenario's selected dataset.

### 5.5 Product Details URLs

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
| id | number | Product identifier |
| name | string | Expected product name |
| description | string | Expected product description |
| price | number | Expected numerical price |
| imageSrc | string | Expected image source |
| detailsImageTestId | string | Product details image locator |

### 5.9 Product Information Validation

PD-003 validates:

- Correct product details URL.
- Visible Back to products button.
- Unique, visible, and correct product name.
- Unique, visible, and correct product description.
- Unique, visible, and correct product price.
- Unique and visible expected image.
- Correct image source.
- Correct alternative text.
- Successful image loading.
- Positive natural image dimensions.

### 5.10 Back Navigation Validation

PD-004 validates:

- Correct product details page and identity.
- Back to products button availability.
- Navigation back to inventory.
- Correct inventory URL and Products title.
- All six expected products.
- Unique product cards.
- Absence of the product details back button.

### 5.11 Cart State Transition Coverage

| Validation | Initial State | After Adding | After Removing |
|---|---|---|---|
| Add to cart button | Visible and enabled | Absent | Visible and enabled |
| Remove button | Absent | Visible and enabled | Absent |
| Cart badge element count | 0 | 1 | 0 |
| Cart badge text | N/A | 1 | N/A |
| Product details URL | Correct | Unchanged | Unchanged |

PD-005 validates the complete cart state transition
for all six products.

The expected button texts and shopping cart link
availability are also validated.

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
| Reported Business Executions | 15 |
| Reported Passed Executions | 15 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |

Product-level iterations are reported as individual
test steps rather than separate business scenarios.

### 5.14 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-PD-001 | Open product details through product name | PD-001 | Covered |
| REQ-PD-002 | Open product details through product image | PD-002 | Covered |
| REQ-PD-003 | Display accurate product details and images | PD-003 | Covered |
| REQ-PD-004 | Navigate back to complete inventory | PD-004 | Covered |
| REQ-PD-005 | Add and remove products directly from details | PD-005 | Covered |

### 5.15 Framework Implementation

- Reusable ProductDetailsPage Page Object.
- Extended InventoryPage navigation methods.
- ProductDetailsPage custom fixture.
- Extended JSON product dataset.
- Product ID-based navigation.
- Dynamic image locator selection.
- Data-driven product validation.
- Image loading validation using expect.poll().
- Web-first assertions.
- Nested test.step() reporting.
- Cross-browser regression testing.

### 5.16 Refactoring and Optimization

| Helper Function | Responsibility |
|---|---|
| verifyDetailsPage() | Validate details URL and page readiness |
| verifyProductIdentity() | Validate product identity and uniqueness |
| verifyEmptyCart() | Validate empty cart and initial button state |
| verifySingleItemCart() | Validate populated cart and Remove button state |

Additional improvements:

- Centralized representative product selection.
- Derived Product type from JSON data.
- Added fail-fast missing-product validation.
- Preserved all five business scenarios.
- Integrated the ShoppingCart component during Phase 4.
- Preserved cartLink and cartBadge for backward compatibility.

### 5.17 Scope Limitations

- Name and image navigation use one representative product.
- Invalid product identifiers are not independently tested.
- Direct product URL access is not independently tested.
- Sorting state persistence after back navigation is not tested.
- Pixel-level image comparison is not covered.
- Cart persistence across independent sessions is not covered.
- Special-user defect detection remains planned.

---

## 6. Module 4 - Shopping Cart

### 6.1 Objective

Validate single and multiple product additions, cart badge
accuracy, product information, quantities, individual and
complete product removal, Continue Shopping navigation,
and cart persistence.

### 6.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an independent browser context.
- The cart is initially empty.
- All six expected products are available.
- Expected product information is available in products.json.

### 6.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| CART-001 | Add a single product to the cart from inventory | High | Smoke, Regression | Correct product is added and badge displays 1 | Passed |
| CART-002 | Add multiple products and verify cart badge | High | Smoke, Regression | All six products are added and badge updates correctly | Passed |
| CART-003 | Verify product names, descriptions, prices and quantities | High | Regression | Cart information matches expected data | Passed |
| CART-004 | Remove a single product from the shopping cart | High | Smoke, Regression | Selected product is removed without affecting remaining products | Passed |
| CART-005 | Remove all products and verify empty cart | High | Regression | All products are removed and badge disappears | Passed |
| CART-006 | Verify Continue Shopping navigation and cart persistence | High | Regression | Cart contents persist during navigation and reload | Passed |

### 6.4 Application URLs and Expected Texts

| Element | Expected Value |
|---|---|
| Inventory URL | /inventory.html |
| Shopping cart URL | /cart.html |
| Inventory title | Products |
| Cart title | Your Cart |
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
| Inventory Add button | /^add-to-cart-/ scoped to product card |
| Inventory Remove button | /^remove-/ scoped to product card |
| Cart Remove button | /^remove-/ scoped to cart item |
| Continue Shopping button | continue-shopping |
| Checkout button | checkout |

### 6.6 Product Dataset Coverage

| Product | CART-001 | CART-002 | CART-003 | CART-004 | CART-005 | CART-006 |
|---|---|---|---|---|---|---|
| Backpack | Added | Added | Validated | Retained | Removed | Persisted |
| Bike Light | N/A | Added | Validated | Removed | Removed | Persisted |
| Bolt T-Shirt | N/A | Added | Validated | Retained | Removed | Added and persisted |
| Fleece Jacket | N/A | Added | Validated | N/A | Removed | Not added |
| Onesie | N/A | Added | Validated | N/A | Removed | Not added |
| Test.allTheThings() T-Shirt (Red) | N/A | Added | Validated | N/A | Removed | Not added |

### 6.7 CART-001 - Single Product Addition

Target product:

`Sauce Labs Backpack`

Validation coverage:

- Verify inventory readiness and empty cart.
- Verify target product uniqueness and visibility.
- Verify initial Add to cart button.
- Add the product.
- Verify Remove replaces Add to cart.
- Verify cart badge displays 1.
- Navigate to the shopping cart.
- Verify exactly one expected cart item.
- Verify product name, description, price, and quantity.
- Verify Remove, Continue Shopping, and Checkout controls.

Expected transition:

`Empty Cart -> One Product Added -> Cart Validation`

### 6.8 CART-002 - Multiple Product Addition

Validation coverage:

- Verify initial empty cart.
- Add all six products individually.
- Verify incremental badge updates.
- Verify Add and Remove button state changes.
- Verify all six products remain added.
- Open the cart.
- Verify exactly six expected products.
- Validate every product against the JSON dataset.

Expected badge progression:

`0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 6`

### 6.9 CART-003 - Product Information Validation

Validation coverage:

- Add the complete six-product catalog.
- Verify product identity and uniqueness.
- Verify product visibility.
- Verify exact product names and descriptions.
- Verify formatted product prices.
- Verify each product quantity equals 1.
- Verify Remove button availability.
- Calculate total displayed quantity.
- Verify total quantity equals 6.
- Verify cart badge matches total quantity.
- Verify Checkout is available.

### 6.10 CART-004 - Single Product Removal

Initial products:

- Sauce Labs Backpack.
- Sauce Labs Bike Light.
- Sauce Labs Bolt T-Shirt.

Product removed:

`Sauce Labs Bike Light`

Expected remaining products:

- Sauce Labs Backpack.
- Sauce Labs Bolt T-Shirt.

Validation coverage:

- Verify initial three-product cart.
- Remove the selected product.
- Verify removed product absence.
- Verify cart URL remains unchanged.
- Verify badge decreases from 3 to 2.
- Verify remaining product information.
- Verify Checkout remains available.
- Return to inventory.
- Verify removed product's Add to cart button is restored.
- Verify remaining products retain Remove buttons.

### 6.11 CART-005 - Complete Cart Removal

Validation coverage:

- Add all six products.
- Verify initial cart contents.
- Remove products individually.
- Verify each removed product is absent.
- Verify remaining product information after every removal.
- Verify incremental cart badge reductions.
- Verify cart URL remains unchanged.
- Verify final zero cart items.
- Verify cart badge disappears.
- Return to inventory.
- Verify all Add to cart buttons are restored.
- Verify all Remove buttons are absent.
- Reopen the cart and confirm it remains empty.

Expected badge progression:

`6 -> 5 -> 4 -> 3 -> 2 -> 1 -> 0`

Empty-cart Checkout button behavior is not asserted.

### 6.12 CART-006 - Continue Shopping and Cart Persistence

Initial products:

- Sauce Labs Backpack.
- Sauce Labs Bike Light.

Additional product:

`Sauce Labs Bolt T-Shirt`

Validation coverage:

- Add and validate the initial two products.
- Click Continue Shopping.
- Verify inventory navigation.
- Verify existing cart contents are preserved.
- Add the additional product.
- Verify badge increases to 3.
- Reopen the shopping cart.
- Verify all three products and their information.
- Reload the cart page.
- Verify cart persistence after reload.
- Return to inventory.
- Verify correct Add and Remove button states for all products.

Persistence is verified within the same browser context,
not across independent browser sessions.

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
| Reported Business Executions | 18 |
| Reported Passed Executions | 18 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |

### 6.15 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CART-001 | Add an individual product | CART-001 | Covered |
| REQ-CART-002 | Support multiple additions and accurate badge updates | CART-002 | Covered |
| REQ-CART-003 | Display accurate cart information and quantities | CART-003 | Covered |
| REQ-CART-004 | Remove an individual product | CART-004 | Covered |
| REQ-CART-005 | Remove all products and restore empty state | CART-005 | Covered |
| REQ-CART-006 | Preserve cart contents during navigation and reload | CART-006 | Covered |

### 6.16 Framework Implementation

| File | Responsibility |
|---|---|
| components/ShoppingCart.ts | Shared cart link, badge, and navigation |
| pages/CartPage.ts | Cart product identification and interactions |
| pages/InventoryPage.ts | Product-specific Add and Remove actions |
| pages/ProductDetailsPage.ts | Reuse shared ShoppingCart locators |
| fixtures/testFixtures.ts | ShoppingCart and CartPage fixtures |
| tests/cart/cart.spec.ts | Six shopping cart scenarios |
| test-data/products.json | Expected product information |

### 6.17 Reusable Helpers

| Helper | Responsibility |
|---|---|
| getProductById() | Retrieve expected product information |
| verifyCartBadge() | Verify empty or populated badge state |
| verifyInventoryPage() | Validate inventory readiness |
| verifyInventoryProductState() | Validate product button states |
| verifyCartPage() | Validate cart URL, title, and controls |
| verifyCartItem() | Validate individual product information |
| verifyCartContents() | Validate complete cart contents |
| addProducts() | Add products and verify badge progression |

### 6.18 Refactoring and Optimization

- Reusable ShoppingCart component.
- Centralized cart navigation and badge locators.
- Backward-compatible ProductDetailsPage properties.
- Product-specific scoped regular expression locators.
- Exact product name matching.
- Reusable assertion and action helpers.
- JSON-derived Product type.
- Readonly product array parameters.
- Non-mutating expected cart state management.
- Nested test steps.
- Independent browser contexts.
- Preservation of all previous 20 business scenarios.

### 6.19 Scope Limitations

- Quantity editing is not independently tested.
- Duplicate product addition is not a separate scenario.
- Direct inventory removal is not a separately registered scenario.
- Cross-session cart persistence is not covered.
- Empty-cart checkout behavior is not independently tested.
- Product discounts are not covered.
- Special-user cart defects remain planned.

---

## 7. Module 5 - Checkout Information

### 7.1 Objective

Validate checkout information submission, mandatory fields,
error dismissal, error recovery, checkout cancellation,
cart preservation, and successful overview navigation.

Introduce dynamic synthetic customer data using Faker.js.

### 7.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an independent browser context.
- The initial shopping cart is empty.
- Faker.js 10.6.0 is installed.
- Two selected products are added before checkout.
- The checkout information form is initially empty.

### 7.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| CI-001 | Submit valid checkout information using Faker.js | High | Smoke, Regression | Checkout Overview opens | Passed |
| CI-002 | Submit empty checkout form and dismiss validation error | High | Regression | Error appears, can be dismissed, and valid submission succeeds | Passed |
| CI-003 | Verify checkout validation without first name | High | Regression | First name error blocks progression | Passed |
| CI-004 | Verify checkout validation without last name | High | Regression | Last name error blocks progression | Passed |
| CI-005 | Verify checkout validation without postal code | High | Regression | Postal code error blocks progression | Passed |
| CI-006 | Cancel checkout and verify cart persistence | High | Regression | Cart opens without losing selected products | Passed |

### 7.4 Application URLs and Titles

| Page | URL | Expected Title |
|---|---|---|
| Inventory | /inventory.html | Products |
| Cart | /cart.html | Your Cart |
| Checkout Information | /checkout-step-one.html | Checkout: Your Information |
| Checkout Overview | /checkout-step-two.html | Checkout: Overview |

### 7.5 Checkout Information Locators

| Element | Test ID |
|---|---|
| Page title | title |
| First name input | firstName |
| Last name input | lastName |
| Postal code input | postalCode |
| Continue button | continue |
| Cancel button | cancel |
| Error message | error |
| Error close button | error-button |
| Cart link | shopping-cart-link |
| Cart badge | shopping-cart-badge |

### 7.6 Expected Validation Messages

| Condition | Expected Error |
|---|---|
| All fields empty | Error: First Name is required |
| First name missing | Error: First Name is required |
| Last name missing | Error: Last Name is required |
| Postal code missing | Error: Postal Code is required |

### 7.7 Selected Product Dataset

| Product ID | Product | Price | Quantity |
|---:|---|---:|---:|
| 4 | Sauce Labs Backpack | $29.99 | 1 |
| 0 | Sauce Labs Bike Light | $9.99 | 1 |

Expected cart item count and badge:

`2`

### 7.8 Dynamic Customer Data

Factory file:

`test-data/customerFactory.ts`

Dependency:

`@faker-js/faker@10.6.0`

| Field | Type | Faker Method |
|---|---|---|
| firstName | string | faker.person.firstName() |
| lastName | string | faker.person.lastName() |
| postalCode | string | faker.location.zipCode('#####') |

Postal codes are strings to preserve possible leading zeroes.

Generated values are synthetic and do not require
real customer information.

### 7.9 Customer Factory and Fixture

Factory function:

`generateCustomerData()`

Customer data type:

```typescript
export type CustomerData = {
  firstName: string;
  lastName: string;
  postalCode: string;
};
```

The factory supports optional overrides using
Partial<CustomerData>.

Example:

```typescript
const customer = generateCustomerData();

const customerWithoutFirstName =
  generateCustomerData({
    firstName: '',
  });
```

Fixture:

`customerData`

Responsibilities:

- Generate synthetic customer information per fixture instance.
- Provide strongly typed customer data.
- Attach generated values to the test report.
- Support valid and invalid checkout scenarios.

Random generation does not guarantee unique values.
Fixed-seed replay is not currently configured.

### 7.10 Common Preconditions

Each checkout information test independently:

1. Opens the inventory page.
2. Verifies the complete product catalog.
3. Verifies the initial empty cart.
4. Adds Backpack and Bike Light.
5. Verifies incremental cart badge updates.
6. Opens the shopping cart.
7. Verifies exact selected products and quantities.
8. Verifies Checkout availability.
9. Navigates to Checkout Information.
10. Verifies input field readiness.
11. Verifies the initial empty form.
12. Verifies the error message is hidden or absent.
13. Verifies the preserved cart badge.

The common workflow is implemented using test.beforeEach().

### 7.11 Checkout Form Readiness

- Correct page URL and title.
- Exactly one of each input field.
- Visible, enabled, and editable input fields.
- Visible and enabled Continue button.
- Visible and enabled Cancel button.
- Empty initial field values.
- Hidden or absent initial error.

### 7.12 CI-001 - Valid Checkout Information

Validation coverage:

- Verify generated first and last names are non-empty.
- Verify generated postal code contains five digits.
- Fill all three fields.
- Verify actual input values.
- Verify no validation error is displayed.
- Click Continue.
- Verify Checkout Overview URL and title.
- Verify cart badge remains 2.
- Verify absence of a validation error on the destination page.

### 7.13 CI-002 - Empty Form and Error Dismissal

Validation coverage:

- Submit all fields empty.
- Verify exact first-name-required error.
- Verify checkout progression is blocked.
- Verify empty field values remain unchanged.
- Verify cart badge remains 2.
- Verify error close button is available.
- Dismiss the error.
- Verify the error and close button become hidden or absent.
- Fill valid generated customer information.
- Resubmit.
- Verify successful Checkout Overview navigation.

### 7.14 CI-003 - Missing First Name

Validation coverage:

- Override firstName with an empty string.
- Preserve valid last name and postal code.
- Attach invalid submitted customer data.
- Verify entered field values.
- Submit and verify the first name error.
- Verify blocked navigation.
- Verify field values and cart badge are preserved.
- Restore the original valid data.
- Resubmit and verify successful overview navigation.

### 7.15 CI-004 - Missing Last Name

Validation coverage:

- Override lastName with an empty string.
- Preserve valid first name and postal code.
- Attach invalid submitted data.
- Verify entered field values.
- Submit and verify the last name error.
- Verify blocked navigation and preserved data.
- Verify cart badge remains 2.
- Restore valid data.
- Verify successful overview navigation after resubmission.

### 7.16 CI-005 - Missing Postal Code

Validation coverage:

- Override postalCode with an empty string.
- Preserve valid first and last names.
- Attach invalid submitted data.
- Verify entered field values.
- Submit and verify the postal code error.
- Verify blocked navigation and preserved data.
- Verify cart badge remains 2.
- Restore valid data.
- Verify successful overview navigation after resubmission.

### 7.17 CI-006 - Checkout Cancellation

Validation coverage:

- Enter valid customer information.
- Verify field values and cart badge.
- Cancel Checkout Information.
- Verify navigation to the shopping cart.
- Verify exact original cart contents.
- Verify Checkout and Continue Shopping availability.
- Return to inventory.
- Verify all six expected products.
- Verify selected product Remove buttons.
- Verify unselected product Add to cart buttons.
- Reopen the cart.
- Verify original products remain unchanged.
- Restart checkout.
- Verify Checkout Information is available again.

Customer field value persistence after restarting checkout
is not independently asserted.

### 7.18 Required-Field Validation Matrix

| Test ID | First Name | Last Name | Postal Code | Initial Result |
|---|---|---|---|---|
| CI-001 | Valid | Valid | Valid | Checkout Overview |
| CI-002 | Empty | Empty | Empty | First name error |
| CI-003 | Empty | Valid | Valid | First name error |
| CI-004 | Valid | Empty | Valid | Last name error |
| CI-005 | Valid | Valid | Empty | Postal code error |
| CI-006 | Valid | Valid | Valid | Cart after cancellation |

### 7.19 Data-Driven Test Registration

CI-003, CI-004, and CI-005 use a typed validation
scenario configuration.

| Property | Responsibility |
|---|---|
| id | Unique test identifier |
| title | Human-readable scenario title |
| missingField | Customer field to make empty |
| expectedError | Expected validation message |

The missingField property uses keyof CustomerData.

Each configured scenario is registered as an independent
Playwright test.

Object spread syntax preserves the original valid data
for error recovery.

### 7.20 Error Recovery Coverage

| Test ID | Initial Error | Recovery Action |
|---|---|---|
| CI-002 | Empty form | Dismiss error and populate all fields |
| CI-003 | Missing first name | Restore valid first name |
| CI-004 | Missing last name | Restore valid last name |
| CI-005 | Missing postal code | Restore valid postal code |

All four recovery workflows verify successful navigation
to Checkout Overview after valid resubmission.

### 7.21 Cart Preservation Coverage

| Workflow | Expected Badge | Validation |
|---|---:|---|
| Initial checkout | 2 | Both selected products |
| Invalid submission | 2 | Unchanged badge |
| Successful submission | 2 | Preserved overview badge |
| Cancellation | 2 | Exact original cart contents |
| Return to inventory | 2 | Correct product button states |
| Restart checkout | 2 | Checkout remains available |

### 7.22 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| CI-001 | Passed | Passed | Passed |
| CI-002 | Passed | Passed | Passed |
| CI-003 | Passed | Passed | Passed |
| CI-004 | Passed | Passed | Passed |
| CI-005 | Passed | Passed | Passed |
| CI-006 | Passed | Passed | Passed |

### 7.23 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 6 |
| Automated Scenarios | 6 |
| Browser Engines | 3 |
| Reported Business Executions | 18 |
| Reported Passed Executions | 18 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |

### 7.24 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CI-001 | Allow progression with valid customer information | CI-001 | Covered |
| REQ-CI-002 | Prevent empty submission and allow error dismissal | CI-002 | Covered |
| REQ-CI-003 | Require a first name | CI-003 | Covered |
| REQ-CI-004 | Require a last name | CI-004 | Covered |
| REQ-CI-005 | Require a postal code | CI-005 | Covered |
| REQ-CI-006 | Cancel checkout without losing selected products | CI-006 | Covered |

### 7.25 Framework Implementation

| File | Responsibility |
|---|---|
| pages/CheckoutInformationPage.ts | Checkout form locators and actions |
| test-data/customerFactory.ts | Typed synthetic customer data generation |
| fixtures/testFixtures.ts | Checkout page and customer data fixtures |
| tests/checkout-information/checkout-information.spec.ts | Six independent checkout scenarios |
| package.json | Faker.js dependency declaration |
| package-lock.json | Locked dependency versions |

### 7.26 Reusable Helpers

| Helper | Responsibility |
|---|---|
| getProductById() | Retrieve expected product data |
| verifyCartBadge() | Validate badge state |
| verifyCartContents() | Validate expected cart products |
| verifyCheckoutInformationPage() | Validate form readiness |
| verifyCustomerInformation() | Validate actual input values |
| verifyEmptyForm() | Validate initial empty fields |
| verifyValidationError() | Validate expected error and blocked navigation |
| verifyCheckoutOverview() | Validate successful navigation |

### 7.27 Page Object Methods

| Method | Responsibility |
|---|---|
| fillFirstName() | Enter first name |
| fillLastName() | Enter last name |
| fillPostalCode() | Enter postal code |
| fillInformation() | Populate all checkout fields |
| continueCheckout() | Submit checkout information |
| cancelCheckout() | Cancel checkout |
| dismissError() | Dismiss validation error |

### 7.28 Reporting Attachments

| Attachment | Applicable Tests |
|---|---|
| Generated Customer Data | CI-001 to CI-006 |
| Submitted Invalid Customer Data | CI-003 to CI-005 |

Attachments support debugging and manual reproduction.

The generated values are not automatically replayed
during retries.

### 7.29 Refactoring and Optimization

- Introduced CheckoutInformationPage.
- Introduced typed customer data factory.
- Integrated Faker.js.
- Added checkoutInformationPage and customerData fixtures.
- Preserved all six previous fixtures.
- Reused existing product data and cart components.
- Extracted common test preconditions.
- Added reusable assertion helpers.
- Registered independent required-field tests using a loop.
- Used Partial<CustomerData> and keyof CustomerData.
- Preserved original valid data using object spread.
- Added report attachments.
- Added validation recovery testing.
- Preserved all previous 26 business scenarios.

### 7.30 Scope Limitations

- Whitespace-only input validation.
- Minimum and maximum input lengths.
- Special-character and Unicode input validation.
- Invalid postal code format rejection.
- International postal code validation.
- Form persistence after reload.
- Form reset after cancellation.
- Empty-cart checkout.
- Direct unauthorized checkout access.
- Fixed-seed randomized test replay.
- Special-user checkout defects.

The five-digit postal code pattern represents generated
test data, not a verified application format restriction.

---

## 8. Module 6 - Checkout Overview and Order Completion

### 8.1 Objective

Validate checkout overview product information, payment
and shipping information, subtotal, tax, final order total,
checkout cancellation, successful purchase, order confirmation,
cart reset, and Back Home navigation.

Introduce reusable financial calculation utilities and
complete authenticated end-to-end purchase automation.

### 8.2 Preconditions

- SauceDemo is accessible.
- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an independent browser context.
- The initial shopping cart is empty.
- Expected product information is available in products.json.
- Faker.js 10.6.0 is installed.
- The customer data factory is available.
- Two selected products are added to the cart.
- Valid synthetic checkout information is submitted.
- Checkout Overview is accessible.

### 8.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| CO-001 | Verify checkout overview product information | High | Smoke, Regression | Product information and quantities match expected data | Passed |
| CO-002 | Verify payment and shipping information | High | Regression | Correct payment and shipping information is displayed | Passed |
| CO-003 | Verify item subtotal calculation | High | Regression | Displayed subtotal matches independently calculated subtotal | Passed |
| CO-004 | Verify tax and final total calculation | High | Smoke, Regression | Tax and total match expected calculations | Passed |
| CO-005 | Cancel checkout overview and verify cart preservation | High | Regression | Inventory opens without losing cart products | Passed |
| CO-006 | Complete purchase and verify order confirmation and cart reset | Critical | Smoke, Regression, E2E | Order completes, cart clears, and Back Home works | Passed |

The CO prefix represents Checkout Overview.

### 8.4 Application URLs and Expected Titles

| Page | Relative URL | Expected Title |
|---|---|---|
| Inventory | /inventory.html | Products |
| Shopping Cart | /cart.html | Your Cart |
| Checkout Information | /checkout-step-one.html | Checkout: Your Information |
| Checkout Overview | /checkout-step-two.html | Checkout: Overview |
| Checkout Complete | /checkout-complete.html | Checkout: Complete! |

### 8.5 Checkout Overview Locators

| Element | Test ID |
|---|---|
| Page title | title |
| Cart list | cart-list |
| Order item | inventory-item |
| Product name | inventory-item-name |
| Product description | inventory-item-desc |
| Product price | inventory-item-price |
| Product quantity | item-quantity |
| Payment information label | payment-info-label |
| Payment information value | payment-info-value |
| Shipping information label | shipping-info-label |
| Shipping information value | shipping-info-value |
| Price total label | total-info-label |
| Item subtotal | subtotal-label |
| Tax | tax-label |
| Final total | total-label |
| Cancel button | cancel |
| Finish button | finish |

Order item locators are scoped to the cart-list container.

Individual order items are identified through exact
product name matching.

### 8.6 Checkout Complete Locators

| Element | Test ID |
|---|---|
| Page title | title |
| Confirmation heading | complete-header |
| Confirmation message | complete-text |
| Confirmation image | pony-express |
| Back Home button | back-to-products |

### 8.7 Expected Application Texts

| Element | Expected Text |
|---|---|
| Overview title | Checkout: Overview |
| Payment label | Payment Information: |
| Payment value | SauceCard #31337 |
| Shipping label | Shipping Information: |
| Shipping value | Free Pony Express Delivery! |
| Price total heading | Price Total |
| Cancel button | Cancel |
| Finish button | Finish |
| Completion title | Checkout: Complete! |
| Confirmation heading | Thank you for your order! |
| Back Home button | Back Home |

Expected confirmation message:

`Your order has been dispatched, and will arrive just as fast as the pony can get there!`

### 8.8 Application Behavior Baseline

The checkout behavior and 8 percent tax calculation were
cross-checked against the SauceDemo application source code.

Source repository:

https://github.com/saucelabs/sample-app-web

| Action | Expected Behavior |
|---|---|
| Continue with valid information | Navigate to Checkout Overview |
| Cancel Checkout Information | Return to shopping cart |
| Cancel Checkout Overview | Return to inventory |
| Finish checkout | Navigate to Checkout Complete |
| Successful order completion | Clear shopping cart |
| Back Home | Return to inventory |

The two checkout cancellation destinations are intentionally
validated as different application behaviors.

### 8.9 Selected Product Dataset

| Product ID | Product | Unit Price | Quantity | Line Total |
|---:|---|---:|---:|---:|
| 4 | Sauce Labs Backpack | $29.99 | 1 | $29.99 |
| 0 | Sauce Labs Bike Light | $9.99 | 1 | $9.99 |
| **Total** | **2 Products** | | **2** | **$39.98** |

Source:

`test-data/products.json`

Products are selected through their stable product IDs.

Expected product information is not dynamically copied
from the actual checkout overview during execution.

### 8.10 Expected Financial Calculation

| Financial Component | Expected Value |
|---|---:|
| Backpack | $29.99 |
| Bike Light | $9.99 |
| Item subtotal | $39.98 |
| Tax rate | 8% |
| Rounded tax | $3.20 |
| Shipping charge | $0.00 |
| Final total | $43.18 |

Calculation:

`Subtotal = 29.99 + 9.99 = 39.98`

`Unrounded Tax = 39.98 x 0.08 = 3.1984`

`Rounded Tax = 3.20`

`Final Total = 39.98 + 3.20 = 43.18`

Expected application display:

- Item total: $39.98
- Tax: $3.20
- Total: $43.18

The expected free shipping behavior is represented by
the verified shipping information text and the absence
of an additional charge in the expected total.

### 8.11 Integer-Based Monetary Calculation

Utility file:

`utils/priceCalculator.ts`

Financial calculations use integer cents to avoid
unnecessary floating-point precision problems.

| Component | Dollar Value | Integer Cents |
|---|---:|---:|
| Backpack | $29.99 | 2999 |
| Bike Light | $9.99 | 999 |
| Subtotal | $39.98 | 3998 |
| Tax | $3.20 | 320 |
| Total | $43.18 | 4318 |

Formula:

`subtotalCents = Sum of expected product prices in cents`

`taxCents = Math.round(subtotalCents x 8 / 100)`

`totalCents = subtotalCents + taxCents`

Currency display formatting:

`$ + (cents / 100).toFixed(2)`

The current utility assumes each selected product
has a quantity of one.

### 8.12 Price Calculator Types

```typescript
type PricedProduct = {
  readonly price: number;
};

export type OrderTotals = {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
};
```

Expected tax configuration:

```typescript
export const TAX_RATE_PERCENT = 8;
```

### 8.13 Reusable Financial Utility Functions

| Function | Responsibility |
|---|---|
| toCents() | Convert dollar amounts to integer cents |
| formatCurrency() | Format integer cents as a dollar value |
| calculateOrderTotals() | Calculate expected subtotal, tax, and total |

The utility separates financial calculation logic from
Page Objects and business test scenarios.

It accepts objects containing a numeric price property
without requiring the complete Product data structure.

### 8.14 Independent Expected Result Strategy

Expected financial results are calculated using:

- Static product prices from products.json.
- Selected product identifiers.
- Expected quantity of one per product.
- The verified 8 percent tax rate.
- Integer-based monetary calculation.
- Currency formatting to two decimal places.

Actual financial results are read through the
CheckoutOverviewPage locators.

Playwright assertions compare the displayed results
against independently calculated expected values.

Expected values are not derived from the application's
displayed subtotal, tax, or final total.

### 8.15 Common Test Preconditions

The common test.beforeEach() hook prepares the
Checkout Overview independently for every scenario.

Workflow:

1. Open inventory.
2. Verify inventory URL and title.
3. Verify all six expected inventory products.
4. Verify initial empty cart badge.
5. Locate Sauce Labs Backpack.
6. Add Backpack to the cart.
7. Verify badge displays 1.
8. Locate Sauce Labs Bike Light.
9. Add Bike Light to the cart.
10. Verify badge displays 2.
11. Open the shopping cart.
12. Verify cart URL and title.
13. Verify both expected cart products.
14. Validate product names, descriptions, prices, and quantities.
15. Verify Checkout is visible and enabled.
16. Click Checkout.
17. Verify Checkout Information URL and title.
18. Verify absence of a validation error.
19. Fill Faker-generated customer information.
20. Verify entered field values.
21. Click Continue.
22. Verify Checkout Overview URL and title.
23. Verify cart list availability.
24. Verify Cancel and Finish controls.
25. Verify cart badge remains 2.
26. Attach expected order data to the report.

Each scenario establishes its own preconditions.

No scenario depends on the result or cart state of
another scenario.

### 8.16 Checkout Overview Readiness Validation

The shared overview assertion helper validates:

- Correct checkout overview URL.
- Visible page title.
- Exact Checkout: Overview title.
- Visible cart list.
- Visible and enabled Cancel button.
- Exact Cancel button text.
- Visible and enabled Finish button.
- Exact Finish button text.

### 8.17 CO-001 - Checkout Overview Product Information

Classification:

- Positive functional testing.
- Smoke testing.
- Regression testing.
- Data-driven product validation.

Validation coverage:

- Verify exactly two order items.
- Locate each expected product by exact name.
- Verify each product exists exactly once.
- Verify each order item is visible.
- Verify exact product name.
- Verify exact product description.
- Verify expected formatted price.
- Verify quantity equals 1 for each product.
- Read displayed quantity values.
- Calculate total displayed quantity.
- Verify total quantity equals 2.
- Verify cart badge matches total quantity.

| Product | Expected Quantity | Expected Price |
|---|---:|---:|
| Sauce Labs Backpack | 1 | $29.99 |
| Sauce Labs Bike Light | 1 | $9.99 |

Expected result:

The Checkout Overview contains exactly the original
selected products with accurate information and quantities.

### 8.18 CO-002 - Payment and Shipping Information

Classification:

- Functional testing.
- Information validation.
- Regression testing.

Validation coverage:

- Verify Payment Information label visibility.
- Verify exact payment label text.
- Verify payment value visibility.
- Verify exact payment information.
- Verify Shipping Information label visibility.
- Verify exact shipping label text.
- Verify shipping value visibility.
- Verify exact shipping information.
- Verify the checkout overview remains available.
- Verify the cart badge remains 2.

Expected payment information:

`SauceCard #31337`

Expected shipping information:

`Free Pony Express Delivery!`

The scenario validates displayed demonstration information.

It does not perform real payment gateway testing
or shipment verification.

### 8.19 CO-003 - Item Subtotal Calculation

Classification:

- Financial calculation testing.
- Functional testing.
- Regression testing.

Validation coverage:

- Verify the original order products.
- Verify individual product prices.
- Verify product quantities.
- Verify Price Total heading.
- Calculate expected subtotal from JSON test data.
- Verify displayed subtotal visibility.
- Compare displayed subtotal with expected subtotal.

Expected calculation:

`2999 + 999 = 3998 cents`

Expected displayed subtotal:

`Item total: $39.98`

Expected result:

The displayed subtotal matches the sum of expected
selected product prices.

### 8.20 CO-004 - Tax and Final Total Calculation

Classification:

- Financial calculation testing.
- Smoke testing.
- Regression testing.

Validation coverage:

- Verify expected order items and quantities.
- Verify the independently calculated subtotal.
- Calculate expected tax at 8 percent.
- Round tax to the nearest integer cent.
- Calculate expected total.
- Verify displayed tax.
- Verify displayed final total.
- Compare both values against independent expectations.

Expected tax:

`Math.round(3998 x 8 / 100) = 320 cents`

Expected total:

`3998 + 320 = 4318 cents`

Expected display:

- Tax: $3.20
- Total: $43.18

Expected result:

The displayed tax and total match the expected
financial calculation for the selected dataset.

### 8.21 CO-005 - Checkout Overview Cancellation

Classification:

- Functional testing.
- Navigation testing.
- Cart persistence testing.
- Regression testing.

Validation coverage:

- Verify original checkout overview contents.
- Verify initial cart badge displays 2.
- Click Cancel on Checkout Overview.
- Verify navigation to inventory.
- Verify inventory URL and Products title.
- Verify all six inventory products.
- Verify order confirmation heading is hidden or absent.
- Verify Finish button is hidden or absent.
- Verify cart badge remains 2.
- Verify selected products retain Remove buttons.
- Verify unselected products retain Add to cart buttons.
- Verify button visibility, enabled state, and expected text.
- Reopen the shopping cart.
- Verify the shopping cart URL and title.
- Verify both original cart products.
- Verify their names, descriptions, prices, and quantities.
- Verify Checkout remains available.

Expected state transition:

`Checkout Overview -> Cancel -> Inventory -> Shopping Cart`

| Product | Expected State After Cancellation |
|---|---|
| Sauce Labs Backpack | Preserved |
| Sauce Labs Bike Light | Preserved |
| Sauce Labs Bolt T-Shirt | Not added |
| Sauce Labs Fleece Jacket | Not added |
| Sauce Labs Onesie | Not added |
| Test.allTheThings() T-Shirt (Red) | Not added |

Expected result:

Cancellation returns the user to inventory without
clearing the original cart products.

### 8.22 CO-006 - Complete Purchase Workflow

Classification:

- Positive functional testing.
- End-to-end testing.
- Smoke testing.
- Regression testing.
- State transition testing.

Complete validation coverage:

#### Stage 1 - Authenticated Context

- Reuse the existing authentication storage state.
- Start with an independent browser context.
- Verify authenticated inventory access.

#### Stage 2 - Product Selection

- Verify inventory readiness.
- Verify empty initial cart.
- Add Backpack and Bike Light.
- Verify incremental badge progression from 0 to 2.

#### Stage 3 - Shopping Cart

- Open the cart.
- Verify both selected products.
- Verify product names, descriptions, prices, and quantities.
- Verify Checkout availability.

#### Stage 4 - Checkout Information

- Navigate to Checkout Information.
- Reuse Faker-generated customer data.
- Fill customer first name, last name, and postal code.
- Verify actual entered values.
- Submit valid checkout information.

#### Stage 5 - Checkout Overview

- Verify Checkout Overview readiness.
- Verify expected order products.
- Verify product names, descriptions, prices, and quantities.
- Verify payment information.
- Verify shipping information.
- Verify item subtotal.
- Verify tax.
- Verify final order total.
- Verify cart badge displays 2.
- Verify Finish is visible and enabled.

#### Stage 6 - Order Completion

- Click Finish.
- Verify Checkout Complete URL.
- Verify Checkout: Complete! title.
- Verify exact confirmation heading.
- Verify exact confirmation message.
- Verify exactly one visible confirmation image.
- Verify image loading completion.
- Verify positive natural image dimensions.
- Verify Back Home is visible and enabled.
- Verify exact Back Home button text.
- Verify Finish button is hidden or absent.

#### Stage 7 - Post-Purchase Cart Reset

- Verify shopping cart link remains visible.
- Verify shopping cart badge is absent.
- Click Back Home.
- Verify inventory URL and title.
- Verify all six expected inventory products.
- Verify confirmation heading is hidden or absent.
- Verify all six Add to cart buttons are restored.
- Verify all Remove buttons are absent.
- Reopen the shopping cart.
- Verify exactly zero cart items.
- Verify cart badge remains absent.
- Verify Continue Shopping remains available.
- Return to inventory.
- Verify the restored empty cart state.

Expected result:

The authenticated purchase workflow completes successfully,
the order confirmation is displayed, and the shopping cart
is restored to its empty state.

### 8.23 Complete Purchase Workflow Diagram

```mermaid
flowchart TD
    A[Authenticated Context] --> B[Inventory]
    B --> C[Add Selected Products]
    C --> D[Shopping Cart]
    D --> E[Checkout Information]
    E --> F[Submit Valid Customer Data]
    F --> G[Checkout Overview]
    G --> H[Validate Order Summary]
    H --> I{Checkout Action}
    I -->|Cancel| J[Return to Inventory]
    J --> K[Verify Cart Preserved]
    I -->|Finish| L[Order Confirmation]
    L --> M[Verify Empty Cart]
    M --> N[Back Home]
    N --> O[Verify Inventory Restored]
    O --> P[Reopen Empty Cart]
    P --> Q[Return to Inventory]
```

### 8.24 Checkout Cancellation Comparison

| Validation | CI-006 | CO-005 |
|---|---|---|
| Starting Page | Checkout Information | Checkout Overview |
| Action | Cancel | Cancel |
| Destination | Shopping Cart | Inventory |
| Cart Badge After Cancellation | 2 | 2 |
| Original Products Preserved | Yes | Yes |
| Order Completion Performed | No | No |

The scenarios validate cancellation behavior at two
different stages of the checkout process.

### 8.25 Order Confirmation Image Validation

The confirmation image is validated using:

- Unique image element count.
- Image visibility.
- HTMLImageElement.complete.
- Positive naturalWidth.
- Positive naturalHeight.
- Playwright expect.poll().

The polling assertion waits for the expected image loading
condition rather than introducing an arbitrary hardcoded wait.

The current validation does not perform pixel-level
visual comparison or assert the exact image asset source.

### 8.26 Post-Purchase State Transition

| Element | Before Purchase | After Purchase |
|---|---|---|
| Selected products | 2 | 0 |
| Cart badge text | 2 | N/A |
| Cart badge element | Present | Absent |
| Selected inventory button | Remove | Add to cart |
| Other inventory buttons | Add to cart | Add to cart |
| Finish button | Available on overview | Absent after navigation |
| Confirmation heading | Not displayed | Displayed on completion page |
| Back Home | Not applicable | Available |

The empty cart is verified both through the badge
and through the actual cart item count.

### 8.27 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| CO-001 | Passed | Passed | Passed |
| CO-002 | Passed | Passed | Passed |
| CO-003 | Passed | Passed | Passed |
| CO-004 | Passed | Passed | Passed |
| CO-005 | Passed | Passed | Passed |
| CO-006 | Passed | Passed | Passed |

### 8.28 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 6 |
| Automated Scenarios | 6 |
| Browser Engines | 3 |
| Reported Business Executions | 18 |
| Reported Passed Executions | 18 |
| Reported Failed Executions | 0 |
| Module Coverage | 100% |
| Reported Pass Rate | 100% |

The authentication setup execution is excluded from
business scenario coverage.

Results are based on local implementation and
regression completion confirmations.

### 8.29 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CO-001 | Display accurate selected product information and quantities | CO-001 | Covered |
| REQ-CO-002 | Display expected payment and shipping information | CO-002 | Covered |
| REQ-CO-003 | Calculate accurate item subtotal | CO-003 | Covered |
| REQ-CO-004 | Calculate accurate tax and final order total | CO-004 | Covered |
| REQ-CO-005 | Allow checkout cancellation without losing selected products | CO-005 | Covered |
| REQ-CO-006 | Complete purchase, display confirmation, clear cart, and allow home navigation | CO-006 | Covered |

Additional supporting requirements:

| Requirement | Supporting Test IDs |
|---|---|
| Preserve cart quantity during checkout progression | CO-001 to CO-006 |
| Display accessible checkout controls | CO-001 to CO-006 |
| Preserve selected products during overview cancellation | CO-005 |
| Restore inventory button states after purchase | CO-006 |
| Load order confirmation image successfully | CO-006 |
| Allow return to inventory after purchase | CO-006 |
| Restore empty cart after order completion | CO-006 |
| Validate the complete authenticated purchase workflow | CO-006 |

### 8.30 Framework Implementation

| File | Responsibility |
|---|---|
| pages/CheckoutOverviewPage.ts | Overview locators, order item identification, and actions |
| pages/CheckoutCompletePage.ts | Confirmation locators and Back Home interaction |
| utils/priceCalculator.ts | Expected financial calculations and currency formatting |
| fixtures/testFixtures.ts | Provide Overview and Complete Page Objects |
| tests/checkout-overview/checkout-overview.spec.ts | Six independent checkout and completion scenarios |
| test-data/customerFactory.ts | Reused synthetic customer generation |
| test-data/products.json | Reused expected product data |
| pages/InventoryPage.ts | Reused inventory navigation and product selection |
| pages/CartPage.ts | Reused cart and checkout interactions |
| components/ShoppingCart.ts | Reused shopping cart navigation and badge locators |
| pages/CheckoutInformationPage.ts | Reused checkout information submission |

### 8.31 Checkout Overview Page Object Methods

| Method | Responsibility |
|---|---|
| getOrderItem() | Locate an order item by exact product name |
| getProductName() | Locate the order item name |
| getProductDescription() | Locate the order item description |
| getProductPrice() | Locate the order item price |
| getProductQuantity() | Locate the order item quantity |
| cancelCheckout() | Cancel checkout overview |
| finishCheckout() | Complete the purchase |

### 8.32 Checkout Complete Page Object Methods

| Method | Responsibility |
|---|---|
| backHome() | Return to the inventory page |

The Page Object also exposes confirmation title,
heading, message, image, and Back Home locators.

Page Objects encapsulate application interactions.

Business assertions and expected outcomes remain
in the test suite.

### 8.33 Reusable Assertion Helpers

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve centralized expected product data |
| verifyCartBadge() | Validate empty or populated cart badge |
| verifyInventoryPage() | Validate inventory readiness |
| verifyInventoryProductStates() | Validate expected product button states |
| verifyCartContents() | Validate complete expected cart contents |
| verifyCheckoutOverviewPage() | Validate overview URL, title, and controls |
| verifyOverviewItems() | Validate selected order item information |
| verifyPaymentAndShipping() | Validate payment and shipping labels and values |
| verifySubtotal() | Validate expected subtotal |
| verifyTaxAndTotal() | Validate expected tax and total |
| verifyOrderCompletion() | Validate successful order confirmation |

Current assertion helpers remain module-specific.

Cross-module helper consolidation remains a planned
global framework optimization.

### 8.34 Reporting Attachments

| Attachment | Description | Applicable Tests |
|---|---|---|
| Generated Customer Data | Synthetic customer information | CO-001 to CO-006 |
| Expected Order Summary | Expected products, quantities, tax rate, and financial totals | CO-001 to CO-006 |

Example expected order summary:

```json
{
  "products": [
    {
      "id": 4,
      "name": "Sauce Labs Backpack",
      "price": 29.99,
      "quantity": 1
    },
    {
      "id": 0,
      "name": "Sauce Labs Bike Light",
      "price": 9.99,
      "quantity": 1
    }
  ],
  "taxRatePercent": 8,
  "subtotal": "$39.98",
  "tax": "$3.20",
  "total": "$43.18"
}
```

The expected order summary attachment supports:

- Test data transparency.
- Financial assertion investigation.
- Failure reproduction.
- Expected versus actual result analysis.
- Improved test reporting.

### 8.35 Refactoring and Optimization

- Introduced CheckoutOverviewPage.
- Introduced CheckoutCompletePage.
- Introduced reusable priceCalculator utility.
- Used integer cents for monetary calculations.
- Calculated expected financial results independently.
- Reused centralized JSON product information.
- Reused Faker.js customer factory.
- Added two custom Page Object fixtures.
- Preserved all eight existing custom fixtures.
- Extracted common checkout preparation using beforeEach().
- Extracted reusable assertion helpers.
- Used scoped exact-name product locators.
- Added financial calculation assertions.
- Added expected order summary attachments.
- Added confirmation image integrity validation.
- Added complete authenticated purchase coverage.
- Added post-purchase cart state validation.
- Introduced the @e2e test classification.
- Avoided arbitrary hardcoded waits.
- Preserved all previous 32 business scenarios.
- Registered six new independent business scenarios.

### 8.36 Scope Limitations

- Financial scenarios use a fixed two-product dataset.
- All possible product combinations are not covered.
- Alternative tax rates are not covered.
- Tax rounding boundaries are not independently parameterized.
- The price calculator is not independently unit tested.
- Multiple quantities of the same product are not supported
  by the current expected calculation utility.
- Discounts, coupons, and promotional pricing are not covered.
- Alternative currencies are not covered.
- Real payment authorization and settlement are not tested.
- Real shipment tracking and delivery are not tested.
- Backend order records are not independently verified.
- Duplicate order prevention is not independently tested.
- Repeated Finish button submission is not independently tested.
- Empty-cart purchase behavior is not independently tested.
- Direct unauthorized completion URL access is not covered.
- Confirmation persistence after reload is not tested.
- Special-user checkout defects remain planned.
- Exact confirmation image source and pixel-level image
  comparison are not covered.
- The purchase scenario reuses authenticated storage state
  rather than performing a fresh UI login inside CO-006.

---

## 9. Dependency Security and Faker.js Integration

### 9.1 Objective

Introduce dynamic synthetic test data without knowingly
retaining the identified Faker.js dependency vulnerability.

### 9.2 Dependency Configuration

| Property | Value |
|---|---|
| Package | @faker-js/faker |
| Initial Version | 9.9.0 |
| Installed Version | 10.6.0 |
| Dependency Type | Development Dependency |
| Version Strategy | Exact Version Pinning |
| Security Verification | npm audit |

### 9.3 Identified Vulnerability

| Field | Details |
|---|---|
| Issue ID | TECH-DEP-001 |
| Affected Package | @faker-js/faker |
| Initial Installed Version | 9.9.0 |
| Affected Range Reported by npm | 10.4.0 and earlier |
| Severity | High |
| Vulnerability Category | Arbitrary code execution |
| Affected Function | helpers.fake |
| Advisory ID | GHSA-qxc2-j82w-r537 |
| Resolution | Upgrade to Faker.js 10.6.0 |
| Status | Resolved at recorded audit |

Advisory reference:

https://github.com/advisories/GHSA-qxc2-j82w-r537

The framework does not currently use helpers.fake().

No exploitation of the vulnerability was attempted.

This was an automation framework dependency issue,
not a confirmed SauceDemo application defect.

### 9.4 Initial Installation

```powershell
npm install --save-dev --save-exact @faker-js/faker@9.9.0
```

Observed result:

```text
added 1 package, and audited 8 packages in 4s

1 high severity vulnerability
```

### 9.5 Vulnerability Investigation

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

### 9.6 Resolution

The affected package was explicitly upgraded:

```powershell
npm install --save-dev --save-exact @faker-js/faker@10.6.0
```

Reasons for the targeted upgrade:

- Address the identified vulnerable dependency.
- Avoid unnecessary unrelated dependency changes.
- Make the upgraded package version explicit.
- Preserve reproducible installations.
- Review compatibility after the major-version upgrade.
- Preserve existing automation functionality.

The unrestricted forced audit fix was not used.

### 9.7 Observed Security Result

```text
changed 1 package, and audited 8 packages in 1s

found 0 vulnerabilities
```

| Metric | Before Upgrade | After Upgrade |
|---|---:|---:|
| High Severity Vulnerabilities | 1 | 0 |
| Total Reported Vulnerabilities | 1 | 0 |
| Faker.js Version | 9.9.0 | 10.6.0 |

The zero-vulnerability result reflects the recorded
dependency tree and advisory database at the time.

It does not guarantee that future vulnerabilities
will not be discovered.

### 9.8 Compatibility Verification

| Verification | Method | Result |
|---|---|---|
| Installed package version | npm ls @faker-js/faker | Confirmed |
| Dependency security | npm audit | 0 reported at recorded audit |
| TypeScript compatibility | npx tsc --noEmit | Completion confirmed |
| Runtime compatibility | Node.js smoke check | Completion confirmed |
| First name generation | faker.person.firstName() | Completion confirmed |
| Last name generation | faker.person.lastName() | Completion confirmed |
| Postal code generation | faker.location.zipCode() | Completion confirmed |
| Framework regression | npx playwright test | Completion confirmed |

The security result was directly observed in shared
terminal output.

Other compatibility and regression results are based
on local completion confirmations.

### 9.9 Runtime Verification Command

```powershell
node -e "const { faker } = require('@faker-js/faker'); console.log({ firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: faker.location.zipCode('#####') });"
```

Illustrative result:

```text
{
  firstName: 'James',
  lastName: 'Smith',
  postalCode: '58321'
}
```

Actual synthetic values vary across executions.

### 9.10 Dependency Maintenance Policy

- Maintain explicit dependency versions where appropriate.
- Commit package.json and package-lock.json together.
- Review dependency upgrade release notes.
- Execute npm audit periodically.
- Investigate reported vulnerabilities.
- Avoid blindly using npm audit fix --force.
- Validate TypeScript compilation after dependency changes.
- Verify runtime compatibility after major-version upgrades.
- Execute regression tests.
- Use npm ci for reproducible CI and Docker installations.

No additional dependency was required during Phase 6.

A fresh Phase 6 audit output has not been attached to
this document. The last directly observed audit result
remains zero reported vulnerabilities.

---

## 10. Consolidated Execution Summary

### 10.1 Module Execution Results

| Module | Business Scenarios | Chromium | Firefox | WebKit | Total Executions |
|---|---:|---:|---:|---:|---:|
| Authentication | 8 | 8 | 8 | 8 | 24 |
| Inventory and Sorting | 7 | 7 | 7 | 7 | 21 |
| Product Details | 5 | 5 | 5 | 5 | 15 |
| Shopping Cart | 6 | 6 | 6 | 6 | 18 |
| Checkout Information | 6 | 6 | 6 | 6 | 18 |
| Checkout Overview and Completion | 6 | 6 | 6 | 6 | 18 |
| **Total** | **38** | **38** | **38** | **38** | **114** |

### 10.2 Overall Regression Results

| Metric | Result |
|---|---:|
| Planned Business Scenarios | 45 |
| Automated Business Scenarios | 38 |
| Remaining Business Scenarios | 7 |
| Overall Scenario Automation Coverage | 84.44% |
| Completed Functional Modules | 6 |
| Browser Engines | 3 |
| Business Test Executions | 114 |
| Authentication Setup Executions | 1 |
| Total Reported Executions | 115 |
| Reported Passed Executions | 115 |
| Reported Failed Executions | 0 |
| Reported Pass Rate | 100% |

### 10.3 Execution Count Calculation

- Authentication: 8 x 3 = 24.
- Inventory and Sorting: 7 x 3 = 21.
- Product Details: 5 x 3 = 15.
- Shopping Cart: 6 x 3 = 18.
- Checkout Information: 6 x 3 = 18.
- Checkout Overview and Completion: 6 x 3 = 18.

Total business executions:

`24 + 21 + 15 + 18 + 18 + 18 = 114`

Total executions including authentication setup:

`114 + 1 = 115`

Authentication setup is a framework prerequisite,
not a separate business test scenario.

### 10.4 Execution Growth by Phase

| Phase | Automated Scenarios | Business Executions | Setup | Total Executions |
|---|---:|---:|---:|---:|
| Phase 1 | 8 | 24 | 1 | 25 |
| Phase 2 | 15 | 45 | 1 | 46 |
| Phase 3 | 20 | 60 | 1 | 61 |
| Phase 4 | 26 | 78 | 1 | 79 |
| Phase 5 | 32 | 96 | 1 | 97 |
| Phase 6 | 38 | 114 | 1 | 115 |

The setup-inclusive counts use the current
authentication setup execution model.

### 10.5 Execution Evidence

Execution status is based on local completion confirmations.

The complete final regression terminal output and
browser-specific HTML report have not been independently
reviewed for this documentation update.

Execution artifacts to retain:

- Playwright HTML reports.
- Terminal execution logs.
- Failure screenshots.
- Failure videos.
- Playwright traces.
- Generated customer data attachments.
- Submitted invalid customer data attachments.
- Expected order summary attachments.
- npm audit output.
- Git commit history.
- Future CI execution artifacts.

Reported pass rates do not guarantee future execution success.

---

## 11. Test Execution Strategy

### 11.1 Browser Coverage

| Browser | Authentication | Inventory | Details | Cart | Checkout Info | Checkout Overview |
|---|---|---|---|---|---|---|
| Chromium | Covered | Covered | Covered | Covered | Covered | Covered |
| Firefox | Covered | Covered | Covered | Covered | Covered | Covered |
| WebKit | Covered | Covered | Covered | Covered | Covered | Covered |

### 11.2 Playwright Project Configuration

| Project | Responsibility |
|---|---|
| setup | Generate authenticated storage state |
| chromium | Execute isolated authentication tests |
| firefox | Execute isolated authentication tests |
| webkit | Execute isolated authentication tests |
| chromium-authenticated | Execute authenticated business tests |
| firefox-authenticated | Execute authenticated business tests |
| webkit-authenticated | Execute authenticated business tests |

Authenticated browser projects depend on the setup project.

Authentication storage state:

`playwright/.auth/standard-user.json`

Authentication state files must remain excluded
from version control.

### 11.3 Test Isolation Strategy

- Authentication tests use fresh browser contexts.
- Authenticated tests reuse generated storage state.
- Every business test receives an independent context.
- Tests do not share cart contents.
- Every cart and checkout test establishes its own preconditions.
- Empty initial cart state is validated before adding products.
- Customer data is generated through a test-scoped fixture.
- Negative data does not mutate the original valid data.
- Expected order totals are derived from static expected data.
- Test execution does not require a fixed business test order.

### 11.4 Test Classification

| Classification | Status |
|---|---|
| Functional Testing | Implemented |
| Positive Testing | Implemented |
| Negative Testing | Implemented |
| Smoke Testing | Implemented |
| Regression Testing | Implemented |
| Cross-Browser Testing | Implemented |
| JSON Data-Driven Testing | Implemented |
| Dynamic Data Generation | Implemented |
| Image Integrity Testing | Implemented |
| Navigation Testing | Implemented |
| State Transition Testing | Implemented |
| Cart Persistence Testing | Implemented |
| Mandatory Field Validation | Implemented |
| Error Dismissal Testing | Implemented |
| Error Recovery Testing | Implemented |
| Checkout Cancellation Testing | Implemented |
| Financial Calculation Testing | Implemented |
| Order Confirmation Testing | Implemented |
| Post-Purchase State Validation | Implemented |
| Authenticated Purchase E2E Testing | Implemented |
| Dependency Security Verification | Performed |
| Dedicated Defect Detection | Planned |
| API Testing | Outside Current Scope |
| Performance Testing | Outside Current Scope |
| Application Security Testing | Outside Current Scope |

### 11.5 Test Design Techniques

| Technique | Application |
|---|---|
| Positive Testing | Valid login and purchase progression |
| Negative Testing | Invalid credentials and missing required fields |
| State Transition Testing | Cart additions, removals, cancellation, and reset |
| JSON Data-Driven Testing | Product and authentication baselines |
| Dynamic Data Generation | Faker-generated customer information |
| Equivalence Partitioning | Empty and non-empty required inputs |
| Boundary-Oriented Checks | Empty, single-item, and full catalog carts |
| Requirement-Based Testing | Requirement-to-test traceability |
| Recovery Testing | Correcting invalid checkout information |
| Independent Expected Result Calculation | Subtotal, tax, and total verification |
| End-to-End Workflow Testing | Authenticated inventory-to-order-completion flow |
| Regression Testing | Re-execution following framework changes |

Complete boundary value analysis for checkout field
lengths and tax rounding is not claimed.

---

## 12. Framework Structure and Components

### 12.1 Page Objects

| File | Responsibility | Status |
|---|---|---|
| pages/LoginPage.ts | Authentication locators and actions | Implemented |
| pages/InventoryPage.ts | Inventory, sorting, navigation, and cart actions | Implemented |
| pages/ProductDetailsPage.ts | Product details and cart actions | Implemented |
| pages/CartPage.ts | Cart item management and checkout navigation | Implemented |
| pages/CheckoutInformationPage.ts | Checkout form and error interactions | Implemented |
| pages/CheckoutOverviewPage.ts | Order summary and checkout completion actions | Implemented |
| pages/CheckoutCompletePage.ts | Confirmation and Back Home navigation | Implemented |

Total Page Objects:

`7`

### 12.2 Reusable Components

| File | Responsibility |
|---|---|
| components/Menu.ts | Reusable menu interactions |
| components/ShoppingCart.ts | Shared cart link, badge, and navigation |

Total reusable components:

`2`

### 12.3 Test Data

| File | Responsibility |
|---|---|
| test-data/users.json | Authentication test data |
| test-data/products.json | Expected product catalog |
| test-data/customerFactory.ts | Synthetic customer data generation |

Static data provides expected application baselines.

Dynamic data provides synthetic customer form inputs.

### 12.4 Utility Functions

| File | Responsibility |
|---|---|
| utils/priceCalculator.ts | Expected financial calculations and currency formatting |

### 12.5 Custom Fixtures

| Fixture | Responsibility |
|---|---|
| loginPage | Provide LoginPage |
| menu | Provide Menu component |
| inventoryPage | Provide InventoryPage |
| productDetailsPage | Provide ProductDetailsPage |
| shoppingCart | Provide ShoppingCart component |
| cartPage | Provide CartPage |
| checkoutInformationPage | Provide CheckoutInformationPage |
| checkoutOverviewPage | Provide CheckoutOverviewPage |
| checkoutCompletePage | Provide CheckoutCompletePage |
| customerData | Provide generated customer information |

Total custom fixtures:

`10`

Fixture definition file:

`fixtures/testFixtures.ts`

### 12.6 Current Test Suites

| Test Suite | Business Scenarios |
|---|---:|
| Authentication | 8 |
| tests/inventory/inventory.spec.ts | 7 |
| tests/product-details/product-details.spec.ts | 5 |
| tests/cart/cart.spec.ts | 6 |
| tests/checkout-information/checkout-information.spec.ts | 6 |
| tests/checkout-overview/checkout-overview.spec.ts | 6 |
| tests/setup/auth.setup.ts | Authentication prerequisite |
| **Total Business Scenarios** | **38** |

Temporary inspection scripts are excluded from
permanent regression coverage.

### 12.7 Framework Directory Structure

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
|   |-- CheckoutOverviewPage.ts
|   |-- CheckoutCompletePage.ts
|
|-- fixtures/
|   |-- testFixtures.ts
|
|-- test-data/
|   |-- users.json
|   |-- products.json
|   |-- customerFactory.ts
|
|-- utils/
|   |-- priceCalculator.ts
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
|   |-- checkout-overview/
|   |   |-- checkout-overview.spec.ts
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

The generated authentication state must not be
committed to version control.

The structure represents primary framework files,
not every generated execution artifact.

---

## 13. Test Execution Commands

Execute commands from the project root.

### 13.1 TypeScript Validation

```powershell
npx tsc --noEmit
```

Expected result:

No TypeScript compilation errors.

### 13.2 Complete Test Discovery

```powershell
npx playwright test --list
```

Expected result:

```text
Total: 115 tests in 7 files
```

### 13.3 Complete Regression Suite

```powershell
npx playwright test
```

Expected successful execution:

```text
115 passed
```

### 13.4 Authentication Tests

```powershell
npx playwright test tests/auth --project=chromium --project=firefox --project=webkit
```

Expected business executions: 24.

### 13.5 Inventory Tests

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 22, including setup.

### 13.6 Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 16, including setup.

### 13.7 Shopping Cart Tests

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 19, including setup.

### 13.8 Checkout Information Tests

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 19, including setup.

### 13.9 Checkout Overview Chromium Tests

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --headed
```

Expected executions: 7, including setup.

### 13.10 Checkout Overview Cross-Browser Tests

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 19, including setup.

### 13.11 Individual Checkout Overview Scenarios

CO-001:

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-001 --headed
```

CO-002:

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-002 --headed
```

CO-003:

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-003 --headed
```

CO-004:

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-004 --headed
```

CO-005:

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-005 --headed
```

CO-006:

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-006 --headed
```

Expected executions for each individual scenario:
2, including authentication setup.

### 13.12 Individual Previous Module Scenarios

Product details example:

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --grep PD-005 --headed
```

Shopping cart example:

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-001 --headed
```

Checkout information example:

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-001 --headed
```

Change the grep test ID to execute another existing
scenario in the corresponding module.

### 13.13 Execute Smoke Tests

```powershell
npx playwright test --grep @smoke
```

### 13.14 Execute Regression Tests

```powershell
npx playwright test --grep @regression
```

### 13.15 Execute Complete Purchase E2E Tests

```powershell
npx playwright test --grep @e2e
```

Expected executions: 4, including authentication setup,
assuming CO-006 is the only @e2e-tagged scenario.

### 13.16 Open HTML Report

```powershell
npx playwright show-report
```

### 13.17 Debug Checkout Overview Tests

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --debug
```

### 13.18 Debug Complete Purchase Workflow

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-006 --debug
```

### 13.19 Debug Previous Modules

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --debug
```

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --debug
```

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --debug
```

### 13.20 Run Tests in UI Mode

```powershell
npx playwright test --ui
```

### 13.21 Application Locator Inspection

```powershell
npx playwright codegen --browser=chromium --target=playwright-test --test-id-attribute=data-test https://www.saucedemo.com
```

### 13.22 Verify Faker.js Installation

```powershell
npm ls @faker-js/faker
```

Expected installed version:

```text
@faker-js/faker@10.6.0
```

### 13.23 Dependency Security Audit

```powershell
npm audit
```

Last directly observed successful audit:

```text
found 0 vulnerabilities
```

### 13.24 Faker.js Runtime Verification

```powershell
node -e "const { faker } = require('@faker-js/faker'); console.log({ firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: faker.location.zipCode('#####') });"
```

### 13.25 Git Verification

```powershell
git diff --check
git status
```

Expected execution counts assume the existing
Playwright configuration and test registration
remain unchanged.

---

## 14. Defect Tracking and Technical Issues

### 14.1 Application Defects

No confirmed application defect has been recorded
within the completed standard-user scenario scope.

Dedicated defect detection using special SauceDemo
user accounts remains planned.

Successful execution of the current scenarios does not
establish that the entire application is defect-free.

### 14.2 Resolved Automation and Dependency Issues

| Issue ID | Module | Issue | Resolution | Status |
|---|---|---|---|---|
| TECH-INV-001 | Inventory | TypeScript compilation errors associated with incomplete test file content | Restore complete imports, data, and existing scenarios | Resolved |
| TECH-PD-001 | Product Details | Strict mode violation caused by multiple matching product name elements | Verify destination URL, page readiness, and unique locator count | Resolved |
| TECH-DEP-001 | Checkout Information | High-severity Faker.js dependency vulnerability | Upgrade from 9.9.0 to 10.6.0 and verify compatibility | Resolved at recorded audit |

### 14.3 TECH-INV-001 - TypeScript Compilation Errors

Observed symptoms:

- Missing test and expect declarations.
- Missing product dataset references.
- Implicit any errors.
- Multiple TypeScript compilation errors.

Likely root cause:

Incomplete test file content after a code replacement
operation.

Resolution:

- Restore the complete test file.
- Restore required imports.
- Restore expected test data.
- Preserve previous scenarios.
- Execute TypeScript validation.
- Execute regression tests.

### 14.4 TECH-PD-001 - Strict Mode Violation

Observed symptoms:

- Product name locator resolved to six elements.
- Product details inspection failed.
- Inventory product names matched the locator.

Likely root cause:

The inspection attempted to access product details
elements before the destination page was ready.

Resolution:

- Verify product details URL.
- Verify Back to products button.
- Verify unique product element counts.
- Verify inventory readiness after back navigation.
- Re-execute the inspection.

Observed inspection result:

`2 passed (4.9s)`

### 14.5 TECH-DEP-001 - Faker.js Dependency Vulnerability

Observed symptoms:

- Faker.js 9.9.0 installation succeeded.
- npm reported one high-severity vulnerability.
- npm audit identified Faker.js as the affected package.
- The suggested automatic fix required a major-version upgrade.

Resolution:

- Investigate the vulnerability using npm audit.
- Identify the affected dependency.
- Avoid unrestricted forced dependency changes.
- Upgrade Faker.js explicitly to 10.6.0.
- Verify installation and audit result.
- Verify TypeScript and runtime compatibility.
- Verify synthetic data generation.
- Execute the regression suite.

Observed security result:

`found 0 vulnerabilities`

Reference:

https://github.com/advisories/GHSA-qxc2-j82w-r537

### 14.6 Shopping Cart Implementation Considerations

- Inventory and product details pages use different button test IDs.
- Inventory and cart Remove buttons use product-specific IDs.
- Product details uses generic add-to-cart and remove IDs.
- Empty cart state is represented by an absent badge.
- Exact product name matching prevents ambiguous item selection.
- Previous Product Details tests retain compatibility with
  the reusable ShoppingCart component.

No additional Phase 4 implementation failure was reported.

### 14.7 Checkout Information Implementation Considerations

- Mandatory field validation differs from format validation.
- Negative test data preserves unrelated valid fields.
- Invalid data does not mutate the original valid data.
- Postal codes are represented as strings.
- Random generation does not guarantee uniqueness.
- Error recovery requires successful subsequent submission.
- Checkout cancellation requires cart preservation.

No additional Phase 5 checkout implementation failure
was reported after the dependency issue was resolved.

### 14.8 Checkout Overview Implementation Considerations

- Expected prices come from the static product dataset.
- Expected subtotal must not be copied from actual UI values.
- Integer cents reduce floating-point precision problems.
- Tax is rounded before formatting the expected display.
- Checkout Information and Checkout Overview have different
  cancellation destinations.
- Overview cancellation preserves selected products.
- Successful purchase clears the cart.
- Confirmation image loading is verified using expect.poll().
- Back Home navigation must restore inventory availability.
- Empty cart verification includes badge absence and zero items.

No additional Phase 6 implementation failure was reported
during local completion confirmation.

Potential financial rounding, locator, and navigation
failures are implementation risks rather than observed
defects in the current regression.

### 14.9 Preventive Measures

- Verify application locators before implementation.
- Verify destination URLs before page-specific assertions.
- Use scoped and unique locators.
- Avoid arbitrary hardcoded waits.
- Preserve scenarios during refactoring.
- Validate TypeScript compilation.
- Execute cross-browser regression.
- Retain traces, screenshots, and videos.
- Centralize expected application data.
- Establish independent test preconditions.
- Avoid dependencies between business scenarios.
- Attach dynamic test data for debugging.
- Preserve valid data during negative testing.
- Use independent expected financial calculations.
- Verify post-action application state.
- Maintain package lockfile.
- Review dependency security findings.
- Verify compatibility after major dependency upgrades.

Automation implementation errors, dependency security
issues, and confirmed application defects are tracked
as separate issue categories.

---

## 15. Framework Implementation Status

| Feature | Status |
|---|---|
| Playwright and TypeScript Setup | Implemented |
| Page Object Model | Implemented |
| Reusable Menu Component | Implemented |
| Reusable ShoppingCart Component | Implemented |
| JSON Data-Driven Testing | Implemented |
| Faker.js Integration | Implemented |
| Customer Data Factory | Implemented |
| Custom Fixtures | Implemented |
| Dynamic Customer Data Fixture | Implemented |
| Authentication Storage State | Implemented |
| Cross-Browser Execution | Implemented |
| Parallel Execution Configuration | Implemented |
| Smoke and Regression Tags | Implemented |
| E2E Test Tag | Implemented |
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
| Checkout Overview Automation | Implemented |
| Checkout Complete Page Object | Implemented |
| Reusable Price Calculator | Implemented |
| Integer-Based Financial Calculation | Implemented |
| Subtotal Validation | Implemented |
| Tax Validation | Implemented |
| Final Order Total Validation | Implemented |
| Payment and Shipping Information Validation | Implemented |
| Order Confirmation Validation | Implemented |
| Confirmation Image Integrity Validation | Implemented |
| Complete Authenticated Purchase Workflow | Implemented |
| Post-Purchase Cart Reset Validation | Implemented |
| Back Home Navigation Validation | Implemented |
| Generated Customer Data Attachments | Implemented |
| Expected Order Summary Attachments | Implemented |
| Dependency Version Pinning | Implemented for Faker.js |
| Dependency Security Audit | Performed |
| Playwright HTML Reporting | Implemented |
| Failure Screenshots | Implemented |
| Failure Videos | Implemented |
| Failure Traces | Implemented |
| Git Version Control | Implemented |
| Test Coverage Documentation | Implemented and maintained |
| Requirement Traceability Matrix | Implemented |
| Complete Menu and Navigation Coverage | Planned |
| Dedicated Defect Detection Suite | Planned |
| Professional Application Bug Reports | Planned |
| Allure Reporting | Planned |
| GitHub Actions CI/CD Customization | Planned |
| GitHub Pages Report Publishing | Planned |
| Docker Integration | Planned |
| Global Framework Optimization | Planned |
| Final Portfolio Documentation | Planned |

---

## 16. Remaining Scope and Next Milestone

### 16.1 Remaining Functional Modules

| Module | Remaining Scenarios | Status |
|---|---:|---|
| Menu, Navigation and Defect Detection | 7 | Planned |
| **Total Remaining** | **7** | **Planned** |

### 16.2 Completed Milestones

| Phase | Module | Completed Scenarios | Status |
|---|---|---|---|
| Phase 1 | Authentication | 8/8 | Completed |
| Phase 2 | Inventory and Sorting | 7/7 | Completed |
| Phase 3 | Product Details | 5/5 | Completed |
| Phase 4 | Shopping Cart | 6/6 | Completed |
| Phase 5 | Checkout Information | 6/6 | Completed |
| Phase 6 | Checkout Overview and Completion | 6/6 | Completed |

### 16.3 Current Milestone

Phase 6 - Checkout Overview and Order Completion

- All six planned business scenarios implemented.
- CheckoutOverviewPage implemented.
- CheckoutCompletePage implemented.
- Reusable price calculator implemented.
- Integer-based monetary calculation implemented.
- Independent expected subtotal calculation implemented.
- Tax and final total validation implemented.
- Payment and shipping information validated.
- Order product names, descriptions, prices, and quantities validated.
- Checkout overview cancellation validated.
- Cart preservation after cancellation validated.
- Complete authenticated purchase workflow implemented.
- Exact order confirmation text validated.
- Confirmation image loading validated.
- Post-purchase cart reset validated.
- Back Home navigation validated.
- Inventory product buttons restored after purchase.
- Expected order summary attachments implemented.
- Existing Faker.js factory reused.
- Custom fixtures extended to ten.
- Previous 32 business scenarios preserved.
- Cross-browser regression completion reported.
- Requirement traceability updated.
- Phase 6 Learning Handbook pending.

### 16.4 Learning Documentation

| Handbook | Status |
|---|---|
| Phase 1 - Authentication | Completed |
| Phase 2 - Inventory and Sorting | Completed |
| Phase 3 - Product Details | Completed |
| Phase 4 - Shopping Cart | Completed |
| Phase 5 - Checkout Information | Completed |
| Phase 6 - Checkout Overview and Completion | Pending |
| Phase 7 - Menu, Navigation and Defect Detection | Planned |

### 16.5 Next Milestone

Phase 7 - Menu, Navigation and Defect Detection

Planned implementation areas:

- Menu opening and closing.
- Menu navigation behavior.
- All Items navigation.
- About navigation.
- Reset App State behavior.
- Additional relevant navigation and state validation.
- Special SauceDemo user account investigation.
- Reproducible application defect detection.
- Professional defect reports.
- Cross-browser regression verification.

Seven business scenarios remain within the current
45-scenario project plan.

Exact scenario allocation, expected behavior, locators,
and defect reproducibility will be verified before
permanent automation implementation.

Observed defects must be distinguished from automation
failures and intentionally unsupported functionality.

### 16.6 Final Framework Milestones

After functional automation is complete:

- Integrate Allure reporting.
- Customize GitHub Actions CI/CD workflows.
- Publish reports using GitHub Pages.
- Integrate Docker execution.
- Consolidate duplicated cross-module helper functions.
- Review framework architecture and maintainability.
- Complete professional application defect documentation.
- Execute final dependency security verification.
- Execute complete cross-browser regression.
- Complete professional README documentation.
- Prepare the final portfolio presentation.

---

**Document Status:** In Progress

**Latest Completed Functional Phase:** Phase 6 - Checkout Overview and Order Completion

**Completed Functional Modules:** 6 out of 7

**Completed Business Scenarios:** 38 out of 45

**Remaining Business Scenarios:** 7

**Overall Planned Scenario Automation Coverage:** 84.44%

**Reported Full Regression Executions:** 115

**Implemented Page Objects:** 7

**Reusable Components:** 2

**Custom Fixtures:** 10

**Installed Faker.js Version:** 10.6.0

**Last Directly Observed npm Audit Vulnerabilities:** 0

**Maintenance Policy:** Update this document after every completed functional module and major framework enhancement.
