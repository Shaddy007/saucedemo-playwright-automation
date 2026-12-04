# Test Coverage and Requirement Traceability

> Current milestone: Phase 13–14. Public repository and report access confirmed by repository owner. Sections 1–25 preserve historical results. Section 26 records the final native run; Section 27 records public release controls.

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
| Current Phase | Phase 7 - Menu, Navigation and Defect Detection |
| Functional Automation Status | Completed |
| Overall Framework Status | In Progress |

### 1.1 Objective

Build a scalable, maintainable, and portfolio-ready end-to-end
test automation framework covering critical e-commerce workflows.

The framework focuses on:

- Functional testing.
- Positive and negative testing.
- Regression testing.
- Smoke testing.
- Cross-browser compatibility.
- Reusable automation architecture.
- JSON data-driven testing.
- Dynamic synthetic test data generation.
- Financial calculation validation.
- End-to-end purchase workflow validation.
- Application defect detection.
- Professional defect documentation.
- Requirement traceability.
- Dependency security awareness.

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
| Menu, Navigation and Defect Detection | 7 | 7 | 0 | 100% | Completed |
| **Total** | **45** | **45** | **0** | **100%** | **Completed** |

### 2.1 Coverage Calculation

- Total planned business scenarios: 45.
- Total automated business scenarios: 45.
- Standard functional scenarios: 43.
- Dedicated defect detection scenarios: 2.
- Remaining planned business scenarios: 0.
- Completed functional modules: 7 out of 7.

Formula:

`Automation Coverage = (Automated Scenarios / Planned Scenarios) x 100`

`Automation Coverage = (45 / 45) x 100 = 100%`

This metric represents automation coverage against the
defined project scope.

It does not represent complete application functionality
coverage, source code coverage, or a defect-free application.

### 2.2 Final Execution Summary

| Metric | Result |
|---|---:|
| Automated Business Scenarios | 45 |
| Browser Engines | 3 |
| Standard Functional Executions | 129 |
| Authentication Setup Executions | 1 |
| Normal Passed Executions Including Setup | 130 |
| Expected Defect Failure Executions | 6 |
| Total Executions | 136 |
| Successful Playwright Outcomes | 136 |
| Unexpected Failures | 0 |
| Confirmed Unique Application Defects | 2 |
| Parallel Workers | 6 |
| Execution Duration | 2.6 minutes |

The successful Playwright outcome count includes
expected failures associated with known defects.

---

## 3. Module 1 - Authentication

### 3.1 Objective

Validate successful authentication, invalid login attempts,
mandatory field validation, logout, unauthorized access
prevention, and authentication error dismissal.

### 3.2 Preconditions

- SauceDemo is accessible.
- Valid demonstration credentials are available.
- Authentication tests use fresh browser contexts.
- Authentication tests do not depend on saved authenticated state.

### 3.3 Test Scenario Coverage

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| AUTH-001 | Login with valid credentials | User is redirected to inventory | Passed |
| AUTH-002 | Login with a locked-out user | Locked-out error appears | Passed |
| AUTH-003 | Login with incorrect password | Authentication error appears | Passed |
| AUTH-004 | Login with empty username | Username validation error appears | Passed |
| AUTH-005 | Login with empty password | Password validation error appears | Passed |
| AUTH-006 | Verify successful logout | User returns to login page | Passed |
| AUTH-007 | Verify protected page access without login | Unauthorized access is prevented | Passed |
| AUTH-008 | Verify login error message dismissal | Authentication error is dismissed | Passed |

### 3.4 Authentication Test Data

Source:

`test-data/users.json`

| User | Purpose |
|---|---|
| standard_user | Standard positive functional testing |
| locked_out_user | Locked-out authentication testing |
| problem_user | Dedicated defect detection |

Valid demonstration password:

`secret_sauce`

The credentials are public demonstration credentials
provided for SauceDemo testing.

### 3.5 Authentication Locators

| Element | Locator |
|---|---|
| Username input | user-name |
| Password input | password |
| Login button | login-button |
| Error message | error |
| Error close button | error-button |
| Open menu button | Role: button, name: Open Menu |
| Logout link | logout-sidebar-link |

### 3.6 Cross-Browser Execution Results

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

### 3.7 Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 8 |
| Automated Scenarios | 8 |
| Browser Engines | 3 |
| Business Executions | 24 |
| Passed Executions | 24 |
| Unexpected Failures | 0 |
| Module Coverage | 100% |

### 3.8 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-AUTH-001 | Authenticate valid users | AUTH-001 | Covered |
| REQ-AUTH-002 | Prevent locked-out users from logging in | AUTH-002 | Covered |
| REQ-AUTH-003 | Reject invalid credentials | AUTH-003 | Covered |
| REQ-AUTH-004 | Validate mandatory username | AUTH-004 | Covered |
| REQ-AUTH-005 | Validate mandatory password | AUTH-005 | Covered |
| REQ-AUTH-006 | Allow authenticated users to log out | AUTH-006 | Covered |
| REQ-AUTH-007 | Prevent unauthorized inventory access | AUTH-007 | Covered |
| REQ-AUTH-008 | Allow authentication error dismissal | AUTH-008 | Covered |

### 3.9 Framework Implementation

- LoginPage Page Object.
- Reusable Menu component.
- Centralized authentication test data.
- Custom Playwright fixtures.
- Positive and negative authentication testing.
- Data-driven negative login scenarios.
- Web-first assertions.
- Independent browser contexts.
- Authentication storage state setup.
- Cross-browser execution.

### 3.10 Scope Limitations

- User registration is outside the application scope.
- Password reset is not covered.
- Account recovery is not covered.
- Multi-factor authentication is not covered.
- Session expiration is not independently tested.
- Concurrent session management is not covered.
- Authentication API testing is outside the current scope.
- Security penetration testing is outside the current scope.

Protected inventory access after successful logout
is additionally covered by MENU-005.

---

## 4. Module 2 - Inventory and Sorting

### 4.1 Objective

Validate product availability, catalog accuracy, product
image integrity, alphabetical sorting, and numerical
price sorting.

### 4.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- The inventory page is accessible.
- Expected product data is available in products.json.

### 4.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Expected Result | Status |
|---|---|---|---|---|
| INV-001 | Verify product inventory count | High | All six products are displayed | Passed |
| INV-002 | Verify product names and prices | High | Names and prices match expected data | Passed |
| INV-003 | Verify product images are displayed correctly | Medium | Correct images are visible and loaded | Passed |
| INV-004 | Verify product sorting by name (A-Z) | High | Products are sorted alphabetically in ascending order | Passed |
| INV-005 | Verify product sorting by name (Z-A) | High | Products are sorted alphabetically in descending order | Passed |
| INV-006 | Verify product sorting by price (Low to High) | High | Prices are sorted numerically in ascending order | Passed |
| INV-007 | Verify product sorting by price (High to Low) | High | Prices are sorted numerically in descending order | Passed |

### 4.4 Verified Product Catalog

| Product ID | Product Name | Price |
|---:|---|---:|
| 4 | Sauce Labs Backpack | $29.99 |
| 0 | Sauce Labs Bike Light | $9.99 |
| 1 | Sauce Labs Bolt T-Shirt | $15.99 |
| 5 | Sauce Labs Fleece Jacket | $49.99 |
| 2 | Sauce Labs Onesie | $7.99 |
| 3 | Test.allTheThings() T-Shirt (Red) | $15.99 |

Source of expected data:

`test-data/products.json`

The expected product catalog is maintained as an
independent static baseline.

### 4.5 Inventory Locators

| Element | Test ID or Locator |
|---|---|
| Page title | title |
| Product card | inventory-item |
| Product name | inventory-item-name |
| Product price | inventory-item-price |
| Sorting dropdown | product-sort-container |
| Product image | img scoped to product card |
| Product title link | item-{id}-title-link |
| Product image link | item-{id}-img-link |
| Add to cart button | /^add-to-cart-/ scoped to product card |
| Remove button | /^remove-/ scoped to product card |

Inventory URL:

`/inventory.html`

Expected title:

`Products`

### 4.6 Sorting Configuration

| Sorting Option | Application Value | Test ID |
|---|---|---|
| Name (A to Z) | az | INV-004 |
| Name (Z to A) | za | INV-005 |
| Price (low to high) | lohi | INV-006 |
| Price (high to low) | hilo | INV-007 |

### 4.7 Image Validation Strategy

- Verify the expected product card exists exactly once.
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
| Business Executions | 21 |
| Passed Executions | 21 |
| Unexpected Failures | 0 |
| Module Coverage | 100% |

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
- Reusable InventoryPage Page Object.
- Scoped exact-name product identification.
- TypeScript union type for sorting options.
- Typed sorting scenario configuration.
- Data-driven sorting test registration.
- Independent expected sorting sequences.
- Opposite initial sorting state validation.
- Product integrity validation after sorting.
- Structured reporting using test.step().
- Preservation of all seven original scenarios.

### 4.12 Related Application Defect

BUG-001 was detected when the same image accuracy
requirement was validated using problem_user.

INV-003 passes for standard_user.

DEF-001 reproduces the incorrect image defect for
problem_user.

This demonstrates that the application behavior
differs between user accounts.

### 4.13 Scope Limitations

- Inventory administration and stock updates.
- Product creation, modification, and deletion.
- Product search and filtering.
- Pagination.
- Independent equal-price tie ordering validation.
- Pixel-level visual image comparison.

Static image source expectations may require updates
after application asset changes.

---

## 5. Module 3 - Product Details

### 5.1 Objective

Validate product details navigation, product information
accuracy, back navigation, and shopping cart actions
directly from individual product details pages.

### 5.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- All six expected products are available.
- Expected product information is available in products.json.
- The cart is initially empty for cart functionality testing.

### 5.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| PD-001 | Open product details by clicking product name | High | Smoke, Regression | Correct details page opens | Passed |
| PD-002 | Open product details by clicking product image | High | Regression | Correct details page opens | Passed |
| PD-003 | Verify product name, description, price and image | High | Regression | Product information matches expected data | Passed |
| PD-004 | Verify navigation back to inventory | High | Regression | Complete inventory is restored | Passed |
| PD-005 | Verify add and remove product from product details | High | Smoke, Regression | Cart badge and button states update correctly | Passed |

### 5.4 Product-Level Coverage

| Product | PD-001 | PD-002 | PD-003 | PD-004 | PD-005 |
|---|---|---|---|---|---|
| Sauce Labs Backpack | Passed | Passed | Passed | Passed | Passed |
| Sauce Labs Bike Light | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Bolt T-Shirt | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Fleece Jacket | N/A | N/A | Passed | Passed | Passed |
| Sauce Labs Onesie | N/A | N/A | Passed | Passed | Passed |
| Test.allTheThings() T-Shirt (Red) | N/A | N/A | Passed | Passed | Passed |

PD-001 and PD-002 use Sauce Labs Backpack as a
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

### 5.8 Product Data Structure

| Property | Type | Responsibility |
|---|---|---|
| id | number | Stable product identifier |
| name | string | Expected product name |
| description | string | Expected product description |
| price | number | Expected numerical price |
| imageSrc | string | Expected image source |
| detailsImageTestId | string | Product details image locator |

### 5.9 Product Information Validation

PD-003 validates:

- Correct product details URL.
- Back to products button visibility.
- Unique and visible product name.
- Correct product name.
- Unique and visible product description.
- Correct product description.
- Unique and visible product price.
- Correct product price.
- Unique and visible expected image.
- Correct image source and alternative text.
- Successful image loading.
- Positive natural image dimensions.

### 5.10 Back Navigation Validation

PD-004 validates:

- Correct product details page and identity.
- Back to products button availability.
- Navigation back to inventory.
- Correct inventory URL and title.
- All six expected inventory products.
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

PD-005 validates the complete state transition
for all six products.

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
| Business Executions | 15 |
| Passed Executions | 15 |
| Unexpected Failures | 0 |
| Module Coverage | 100% |

Product-level iterations are reported as test steps
rather than separately registered business scenarios.

### 5.14 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-PD-001 | Open details through product name | PD-001 | Covered |
| REQ-PD-002 | Open details through product image | PD-002 | Covered |
| REQ-PD-003 | Display accurate product details and images | PD-003 | Covered |
| REQ-PD-004 | Navigate back to complete inventory | PD-004 | Covered |
| REQ-PD-005 | Add and remove products directly from details | PD-005 | Covered |

### 5.15 Reusable Helpers

| Helper Function | Responsibility |
|---|---|
| verifyDetailsPage() | Validate details URL and page readiness |
| verifyProductIdentity() | Validate product identity and uniqueness |
| verifyEmptyCart() | Validate empty cart and initial button state |
| verifySingleItemCart() | Validate populated cart and Remove button |

### 5.16 Framework Implementation and Optimization

- Reusable ProductDetailsPage Page Object.
- Extended InventoryPage navigation methods.
- ProductDetailsPage custom fixture.
- Extended centralized JSON dataset.
- Product ID-based navigation.
- Dynamic image locator selection.
- Data-driven product validation.
- Image loading validation using expect.poll().
- Web-first assertions.
- Nested test.step() reporting.
- JSON-derived Product type.
- Fail-fast missing-product validation.
- Reusable ShoppingCart component integration.
- Backward-compatible cartLink and cartBadge properties.
- Preservation of all five business scenarios.

### 5.17 Scope Limitations

- Name and image navigation use one representative product.
- Invalid product identifiers are not independently tested.
- Direct product URL access is not independently tested.
- Sorting persistence after back navigation is not covered.
- Pixel-level image comparison is not covered.
- Cart persistence across independent sessions is not covered.

---

## 6. Module 4 - Shopping Cart

### 6.1 Objective

Validate single and multiple product additions, cart
badge accuracy, product information, quantities,
individual and complete removal, Continue Shopping
navigation, and shopping cart persistence.

### 6.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an independent browser context.
- The shopping cart is initially empty.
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
- Add the target product.
- Verify Remove replaces Add to cart.
- Verify cart badge displays 1.
- Navigate to the shopping cart.
- Verify exactly one expected product.
- Validate name, description, price, and quantity.
- Verify Remove, Continue Shopping, and Checkout controls.

Expected transition:

`Empty Cart -> One Product Added -> Cart Validation`

### 6.8 CART-002 - Multiple Product Addition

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

- Add the complete six-product catalog.
- Verify product identity and uniqueness.
- Verify product visibility.
- Verify exact names and descriptions.
- Verify formatted product prices.
- Verify quantity equals 1 for every product.
- Verify Remove button availability.
- Calculate the total displayed quantity.
- Verify total quantity equals 6.
- Verify cart badge matches total quantity.
- Verify Checkout availability.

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

- Add all six products.
- Verify initial cart contents.
- Remove products individually.
- Verify each removed product is absent.
- Verify remaining product information after every removal.
- Verify incremental badge reductions.
- Verify shopping cart URL remains unchanged.
- Verify zero cart items.
- Verify the cart badge disappears.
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
- Reload the shopping cart page.
- Verify cart persistence after reload.
- Return to inventory.
- Verify correct button states for all products.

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
| Business Executions | 18 |
| Passed Executions | 18 |
| Unexpected Failures | 0 |
| Module Coverage | 100% |

### 6.15 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CART-001 | Add an individual product | CART-001 | Covered |
| REQ-CART-002 | Support multiple additions and accurate badge updates | CART-002 | Covered |
| REQ-CART-003 | Display accurate product information and quantities | CART-003 | Covered |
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

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve expected product data |
| verifyCartBadge() | Validate empty or populated badge |
| verifyInventoryPage() | Validate inventory readiness |
| verifyInventoryProductState() | Validate product button states |
| verifyCartPage() | Validate cart URL, title, and controls |
| verifyCartItem() | Validate individual cart products |
| verifyCartContents() | Validate complete expected cart |
| addProducts() | Add products and verify badge progression |

### 6.18 Refactoring and Optimization

- Introduced reusable ShoppingCart component.
- Centralized shared cart locators.
- Preserved existing ProductDetailsPage interfaces.
- Used scoped regular expression button locators.
- Used exact product name matching.
- Extracted reusable assertion helpers.
- Derived Product type from JSON data.
- Used readonly product array parameters.
- Used non-mutating expected state management.
- Used nested test steps.
- Avoided arbitrary hardcoded waits.
- Preserved all previous 20 business scenarios.

### 6.19 Related Application Defect

BUG-002 was detected during product addition using
problem_user.

CART-001 and CART-002 validate successful product
addition using standard_user.

DEF-002 detects the inability to add Sauce Labs
Bolt T-Shirt using problem_user.

### 6.20 Scope Limitations

- Quantity editing is not independently tested.
- Duplicate product addition is not a separate scenario.
- Direct inventory removal is not a separately registered scenario.
- Cross-session cart persistence is not covered.
- Empty-cart checkout behavior is not independently tested.
- Product discounts are not covered.
- Special-user cart defect coverage is limited to DEF-002.

---

## 7. Module 5 - Checkout Information

### 7.1 Objective

Validate checkout information submission, mandatory
fields, error dismissal, error recovery, cancellation,
cart preservation, and successful overview navigation.

Introduce synthetic customer data using Faker.js.

### 7.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Every test starts with an independent browser context.
- The cart is initially empty.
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

Postal codes are represented as strings to preserve
possible leading zeroes.

Generated information is synthetic and does not
require real customer information.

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

const invalidCustomer = generateCustomerData({
  firstName: '',
});
```

Fixture:

`customerData`

Responsibilities:

- Generate synthetic customer information.
- Provide strongly typed customer data.
- Attach generated values to the test report.
- Support independent valid and invalid checkout tests.

Random generation does not guarantee uniqueness.

Fixed-seed replay is not currently configured.

### 7.10 Common Preconditions

Each checkout information test independently:

1. Opens inventory.
2. Verifies the complete product catalog.
3. Verifies the initial empty cart.
4. Adds Backpack and Bike Light.
5. Verifies incremental badge updates.
6. Opens the shopping cart.
7. Verifies exact cart products and quantities.
8. Verifies Checkout availability.
9. Navigates to Checkout Information.
10. Verifies input field readiness.
11. Verifies the initial empty form.
12. Verifies the error is hidden or absent.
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

- Verify generated names are non-empty.
- Verify generated postal code contains five digits.
- Fill all checkout information fields.
- Verify actual entered values.
- Verify no validation error is displayed.
- Click Continue.
- Verify Checkout Overview URL and title.
- Verify cart badge remains 2.
- Verify absence of validation errors.

### 7.13 CI-002 - Empty Form and Error Dismissal

- Submit all fields empty.
- Verify the first-name-required error.
- Verify checkout progression is blocked.
- Verify empty field values remain unchanged.
- Verify cart badge remains 2.
- Verify error close button availability.
- Dismiss the validation error.
- Verify the error and close button are hidden or absent.
- Fill valid generated information.
- Resubmit.
- Verify successful Checkout Overview navigation.

### 7.14 CI-003 - Missing First Name

- Override firstName with an empty string.
- Preserve valid last name and postal code.
- Attach invalid submitted data.
- Verify entered field values.
- Submit and verify the expected first name error.
- Verify checkout progression is blocked.
- Verify entered values and cart badge are preserved.
- Restore original valid customer data.
- Resubmit and verify successful overview navigation.

### 7.15 CI-004 - Missing Last Name

- Override lastName with an empty string.
- Preserve valid first name and postal code.
- Attach invalid submitted data.
- Verify entered field values.
- Submit and verify the expected last name error.
- Verify blocked navigation and preserved data.
- Verify cart badge remains 2.
- Restore valid data.
- Resubmit and verify successful overview navigation.

### 7.16 CI-005 - Missing Postal Code

- Override postalCode with an empty string.
- Preserve valid first and last names.
- Attach invalid submitted data.
- Verify entered field values.
- Submit and verify the expected postal code error.
- Verify blocked navigation and preserved data.
- Verify cart badge remains 2.
- Restore valid customer data.
- Resubmit and verify successful overview navigation.

### 7.17 CI-006 - Checkout Cancellation

- Enter valid customer information.
- Verify entered values and cart badge.
- Cancel Checkout Information.
- Verify navigation to the shopping cart.
- Verify exact original cart contents.
- Verify Checkout and Continue Shopping availability.
- Return to inventory.
- Verify all six inventory products.
- Verify selected product Remove buttons.
- Verify unselected product Add to cart buttons.
- Reopen the cart.
- Verify original products remain unchanged.
- Restart checkout.
- Verify Checkout Information is available again.

Customer field value persistence after restarting
checkout is not independently asserted.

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
| missingField | Customer field to override |
| expectedError | Expected validation message |

The missingField property uses keyof CustomerData.

Each configured scenario is registered as an
independent Playwright test.

Object spread preserves original valid data for
subsequent error recovery.

### 7.20 Error Recovery Coverage

| Test ID | Initial Error | Recovery Action |
|---|---|---|
| CI-002 | Empty form | Dismiss error and populate fields |
| CI-003 | Missing first name | Restore valid first name |
| CI-004 | Missing last name | Restore valid last name |
| CI-005 | Missing postal code | Restore valid postal code |

All four recovery workflows verify successful overview
navigation after valid resubmission.

### 7.21 Cart Preservation Coverage

| Workflow | Expected Badge | Validation |
|---|---:|---|
| Initial checkout | 2 | Original selected products |
| Invalid submission | 2 | Unchanged badge |
| Successful submission | 2 | Preserved overview badge |
| Checkout cancellation | 2 | Exact original cart contents |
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
| Business Executions | 18 |
| Passed Executions | 18 |
| Unexpected Failures | 0 |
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
| tests/checkout-information/checkout-information.spec.ts | Six checkout scenarios |
| package.json | Faker.js development dependency |
| package-lock.json | Locked dependency versions |

### 7.26 Reusable Helpers

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve expected product information |
| verifyCartBadge() | Validate badge state |
| verifyCartContents() | Validate expected cart products |
| verifyCheckoutInformationPage() | Validate form readiness |
| verifyCustomerInformation() | Validate actual input values |
| verifyEmptyForm() | Validate initial empty fields |
| verifyValidationError() | Validate errors and blocked navigation |
| verifyCheckoutOverview() | Validate successful overview navigation |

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

Attachments support failure investigation and
manual reproduction.

Generated values are not automatically replayed
during retries.

### 7.29 Refactoring and Optimization

- Introduced CheckoutInformationPage.
- Introduced typed customer data factory.
- Integrated Faker.js.
- Added checkoutInformationPage and customerData fixtures.
- Preserved all previous fixtures.
- Reused centralized product data.
- Reused cart and inventory components.
- Extracted common test preconditions.
- Extracted reusable assertions.
- Registered independent required-field tests using a loop.
- Used Partial<CustomerData> and keyof CustomerData.
- Preserved original data using object spread.
- Added report attachments.
- Added error recovery and cancellation testing.
- Preserved all previous 26 business scenarios.

### 7.30 Scope Limitations

- Whitespace-only input validation.
- Minimum and maximum input lengths.
- Special-character and Unicode validation.
- Invalid postal code format rejection.
- International postal code validation.
- Form persistence after reload.
- Form reset after cancellation.
- Empty-cart checkout.
- Direct unauthorized checkout access.
- Fixed-seed randomized test replay.
- Special-user checkout defects.

The five-digit postal code pattern represents
generated test data, not a verified application
format restriction.

---

## 8. Module 6 - Checkout Overview and Order Completion

### 8.1 Objective

Validate checkout overview products, payment and
shipping information, subtotal, tax, final order
total, checkout cancellation, order completion,
confirmation, cart reset, and Back Home navigation.

Introduce reusable financial calculation utilities
and complete authenticated purchase E2E testing.

### 8.2 Preconditions

- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- Each test starts with an independent browser context.
- The initial cart is empty.
- Expected product information is available.
- Faker.js and the customer factory are available.
- Two selected products are added to the cart.
- Valid synthetic checkout information is submitted.
- Checkout Overview is accessible.

### 8.3 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Result | Status |
|---|---|---|---|---|---|
| CO-001 | Verify checkout overview product information | High | Smoke, Regression | Products and quantities match expected data | Passed |
| CO-002 | Verify payment and shipping information | High | Regression | Correct payment and shipping information is displayed | Passed |
| CO-003 | Verify item subtotal calculation | High | Regression | Displayed subtotal matches expected subtotal | Passed |
| CO-004 | Verify tax and final total calculation | High | Smoke, Regression | Tax and total match expected calculations | Passed |
| CO-005 | Cancel checkout overview and verify cart preservation | High | Regression | Inventory opens without losing products | Passed |
| CO-006 | Complete purchase and verify order confirmation and cart reset | Critical | Smoke, Regression, E2E | Order completes, cart clears, and Back Home works | Passed |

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

Order item locators are scoped to the cart-list
container and identified using exact product names.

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

Checkout behavior and the 8 percent tax rate were
cross-checked against the SauceDemo application source.

Source repository:

https://github.com/saucelabs/sample-app-web

| Action | Expected Behavior |
|---|---|
| Continue with valid information | Navigate to Checkout Overview |
| Cancel Checkout Information | Return to shopping cart |
| Cancel Checkout Overview | Return to inventory |
| Finish checkout | Navigate to Checkout Complete |
| Successful purchase | Clear shopping cart |
| Back Home | Return to inventory |

### 8.9 Selected Product Dataset

| Product ID | Product | Unit Price | Quantity | Line Total |
|---:|---|---:|---:|---:|
| 4 | Sauce Labs Backpack | $29.99 | 1 | $29.99 |
| 0 | Sauce Labs Bike Light | $9.99 | 1 | $9.99 |
| **Total** | **2 Products** | | **2** | **$39.98** |

Products are retrieved from the independent expected
dataset using their stable product identifiers.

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

Free shipping is represented by the verified shipping
text and the absence of an additional charge in
the expected total.

### 8.11 Integer-Based Monetary Calculation

Utility file:

`utils/priceCalculator.ts`

| Component | Dollar Value | Integer Cents |
|---|---:|---:|
| Backpack | $29.99 | 2999 |
| Bike Light | $9.99 | 999 |
| Subtotal | $39.98 | 3998 |
| Tax | $3.20 | 320 |
| Total | $43.18 | 4318 |

Integer cents reduce unnecessary floating-point
precision problems.

The current utility assumes a quantity of one
for every selected product.

### 8.12 Financial Utility Types and Configuration

```typescript
type PricedProduct = {
  readonly price: number;
};

export type OrderTotals = {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
};

export const TAX_RATE_PERCENT = 8;
```

### 8.13 Reusable Financial Functions

| Function | Responsibility |
|---|---|
| toCents() | Convert dollars to integer cents |
| formatCurrency() | Format integer cents as dollars |
| calculateOrderTotals() | Calculate expected subtotal, tax, and total |

Financial calculations are separated from application
Page Objects and business test scenarios.

### 8.14 Independent Expected Result Strategy

Expected financial results are calculated using:

- Static prices from products.json.
- Selected product identifiers.
- Expected quantity of one per product.
- Verified 8 percent tax rate.
- Integer-based monetary calculations.
- Two-decimal currency formatting.

Expected financial values are not copied from
the application's displayed totals.

### 8.15 Common Test Preconditions

The test.beforeEach() hook independently:

1. Opens inventory.
2. Verifies inventory readiness.
3. Verifies the initial empty cart.
4. Adds Backpack and Bike Light.
5. Verifies incremental badge updates.
6. Opens the shopping cart.
7. Verifies both expected products.
8. Validates names, descriptions, prices, and quantities.
9. Verifies Checkout availability.
10. Navigates to Checkout Information.
11. Fills Faker-generated customer information.
12. Verifies entered values.
13. Clicks Continue.
14. Verifies Checkout Overview readiness.
15. Verifies Cancel and Finish controls.
16. Verifies cart badge remains 2.
17. Attaches expected financial information.

### 8.16 Checkout Overview Readiness

- Correct checkout overview URL.
- Visible Checkout: Overview title.
- Visible cart list.
- Visible and enabled Cancel button.
- Correct Cancel button text.
- Visible and enabled Finish button.
- Correct Finish button text.

### 8.17 CO-001 - Overview Product Information

- Verify exactly two order items.
- Locate products by exact expected name.
- Verify each product exists exactly once.
- Verify product visibility.
- Validate names and descriptions.
- Validate formatted prices.
- Validate quantity equals 1.
- Calculate total displayed quantity.
- Verify total quantity equals 2.
- Verify the cart badge matches total quantity.

### 8.18 CO-002 - Payment and Shipping Information

- Verify payment label visibility and text.
- Verify exact payment value.
- Verify shipping label visibility and text.
- Verify exact shipping value.
- Verify the overview remains available.
- Verify cart badge remains 2.

Expected payment:

`SauceCard #31337`

Expected shipping:

`Free Pony Express Delivery!`

This scenario validates displayed demonstration
information, not actual payment processing or shipment.

### 8.19 CO-003 - Item Subtotal Calculation

- Verify expected products.
- Verify individual prices and quantities.
- Verify Price Total heading.
- Calculate subtotal independently.
- Verify displayed subtotal visibility.
- Compare displayed and expected subtotal.

Expected subtotal:

`Item total: $39.98`

### 8.20 CO-004 - Tax and Final Total Calculation

- Verify expected products and quantities.
- Verify expected subtotal.
- Calculate tax at 8 percent.
- Round tax to the nearest integer cent.
- Calculate expected total.
- Compare displayed tax and total against expectations.

Expected calculation:

`Math.round(3998 x 8 / 100) = 320 cents`

`3998 + 320 = 4318 cents`

Expected display:

- Tax: $3.20
- Total: $43.18

### 8.21 CO-005 - Checkout Overview Cancellation

- Verify original overview product contents.
- Verify initial cart badge displays 2.
- Cancel checkout overview.
- Verify inventory navigation.
- Verify all six inventory products.
- Verify order confirmation heading is hidden or absent.
- Verify Finish button is hidden or absent.
- Verify cart badge remains 2.
- Verify selected products retain Remove buttons.
- Verify other products retain Add to cart buttons.
- Reopen the shopping cart.
- Verify both original products and quantities.
- Verify Checkout remains available.

Expected workflow:

`Checkout Overview -> Cancel -> Inventory -> Shopping Cart`

### 8.22 CO-006 - Complete Purchase Workflow

#### Stage 1 - Authenticated Context

- Reuse authenticated storage state.
- Start with an independent browser context.
- Verify authenticated inventory access.

#### Stage 2 - Product Selection

- Verify inventory readiness.
- Verify initial empty cart.
- Add Backpack and Bike Light.
- Verify badge progression from 0 to 2.

#### Stage 3 - Shopping Cart

- Open the shopping cart.
- Verify both selected products.
- Validate names, descriptions, prices, and quantities.
- Verify Checkout availability.

#### Stage 4 - Checkout Information

- Navigate to Checkout Information.
- Generate synthetic customer information.
- Fill first name, last name, and postal code.
- Verify actual entered values.
- Submit valid checkout information.

#### Stage 5 - Checkout Overview

- Verify overview readiness.
- Verify expected products and quantities.
- Verify payment information.
- Verify shipping information.
- Verify item subtotal.
- Verify tax.
- Verify final total.
- Verify cart badge displays 2.
- Verify Finish availability.

#### Stage 6 - Order Completion

- Click Finish.
- Verify Checkout Complete URL.
- Verify Checkout: Complete! title.
- Verify exact confirmation heading.
- Verify exact confirmation message.
- Verify unique and visible confirmation image.
- Verify successful image loading.
- Verify Back Home availability and text.
- Verify Finish button is hidden or absent.

#### Stage 7 - Post-Purchase Cart Reset

- Verify cart link remains visible.
- Verify the cart badge is absent.
- Click Back Home.
- Verify inventory URL and title.
- Verify all six products.
- Verify confirmation heading is hidden or absent.
- Verify all Add to cart buttons are restored.
- Verify all Remove buttons are absent.
- Reopen the shopping cart.
- Verify exactly zero cart items.
- Verify cart badge remains absent.
- Verify Continue Shopping remains available.
- Return to inventory.
- Verify the restored empty cart.

### 8.23 Purchase Workflow Diagram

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
| Order Completed | No | No |

### 8.25 Confirmation Image Validation

- Unique image count.
- Image visibility.
- HTMLImageElement.complete.
- Positive naturalWidth.
- Positive naturalHeight.
- Playwright expect.poll().

The polling assertion waits for image loading rather
than introducing arbitrary hardcoded delays.

### 8.26 Post-Purchase State Transition

| Element | Before Purchase | After Purchase |
|---|---|---|
| Selected products | 2 | 0 |
| Cart badge text | 2 | N/A |
| Cart badge element | Present | Absent |
| Selected product buttons | Remove | Add to cart |
| Other product buttons | Add to cart | Add to cart |
| Finish button | Available | Absent after navigation |
| Confirmation heading | Not displayed | Displayed on completion page |
| Back Home | N/A | Available |

The empty cart is validated using both badge absence
and actual cart item count.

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
| Business Executions | 18 |
| Passed Executions | 18 |
| Unexpected Failures | 0 |
| Module Coverage | 100% |

### 8.29 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Status |
|---|---|---|---|
| REQ-CO-001 | Display accurate order products and quantities | CO-001 | Covered |
| REQ-CO-002 | Display expected payment and shipping information | CO-002 | Covered |
| REQ-CO-003 | Calculate accurate item subtotal | CO-003 | Covered |
| REQ-CO-004 | Calculate accurate tax and final total | CO-004 | Covered |
| REQ-CO-005 | Cancel overview without losing cart products | CO-005 | Covered |
| REQ-CO-006 | Complete purchase, display confirmation, clear cart, and allow home navigation | CO-006 | Covered |

### 8.30 Framework Implementation

| File | Responsibility |
|---|---|
| pages/CheckoutOverviewPage.ts | Order summary locators and actions |
| pages/CheckoutCompletePage.ts | Confirmation and Back Home interaction |
| utils/priceCalculator.ts | Expected financial calculations |
| fixtures/testFixtures.ts | Overview and Complete Page Object fixtures |
| tests/checkout-overview/checkout-overview.spec.ts | Six independent scenarios |
| test-data/customerFactory.ts | Reused synthetic customer data |
| test-data/products.json | Reused expected product information |

### 8.31 Reusable Assertion Helpers

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve expected product information |
| verifyCartBadge() | Validate cart badge state |
| verifyInventoryPage() | Validate inventory readiness |
| verifyInventoryProductStates() | Validate inventory buttons |
| verifyCartContents() | Validate expected cart contents |
| verifyCheckoutOverviewPage() | Validate overview readiness |
| verifyOverviewItems() | Validate selected order items |
| verifyPaymentAndShipping() | Validate payment and shipping information |
| verifySubtotal() | Validate expected subtotal |
| verifyTaxAndTotal() | Validate expected tax and total |
| verifyOrderCompletion() | Validate successful confirmation |

### 8.32 Page Object Methods

| Page Object | Method | Responsibility |
|---|---|---|
| CheckoutOverviewPage | getOrderItem() | Identify order item by name |
| CheckoutOverviewPage | getProductName() | Locate order item name |
| CheckoutOverviewPage | getProductDescription() | Locate order item description |
| CheckoutOverviewPage | getProductPrice() | Locate order item price |
| CheckoutOverviewPage | getProductQuantity() | Locate order item quantity |
| CheckoutOverviewPage | cancelCheckout() | Cancel checkout overview |
| CheckoutOverviewPage | finishCheckout() | Complete the purchase |
| CheckoutCompletePage | backHome() | Return to inventory |

### 8.33 Reporting Attachments

| Attachment | Applicable Tests |
|---|---|
| Generated Customer Data | CO-001 to CO-006 |
| Expected Order Summary | CO-001 to CO-006 |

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

### 8.34 Refactoring and Optimization

- Introduced CheckoutOverviewPage.
- Introduced CheckoutCompletePage.
- Introduced reusable financial calculator.
- Used integer cents for calculations.
- Used independent expected financial results.
- Reused JSON product information.
- Reused Faker.js customer factory.
- Extended custom fixtures to ten.
- Extracted common checkout preparation.
- Extracted reusable assertion helpers.
- Added financial calculation assertions.
- Added expected order summary attachments.
- Added confirmation image validation.
- Added complete authenticated purchase testing.
- Added post-purchase cart reset validation.
- Introduced the @e2e tag.
- Preserved all previous 32 scenarios.

### 8.35 Scope Limitations

- Financial scenarios use a fixed two-product dataset.
- All product combinations are not covered.
- Alternative tax rates are not tested.
- Tax rounding boundaries are not independently parameterized.
- Price calculator unit tests are not implemented.
- Multiple quantities of the same product are not covered.
- Discounts, coupons, and alternative currencies are not covered.
- Real payment authorization is not tested.
- Real shipment tracking is not tested.
- Backend order records are not independently verified.
- Duplicate order prevention is not independently tested.
- Empty-cart purchase behavior is not tested.
- Direct unauthorized completion URL access is not tested.
- Confirmation persistence after reload is not covered.
- Pixel-level confirmation image comparison is not covered.

CO-006 reuses authenticated storage state rather than
performing a fresh UI login inside the scenario.

---

## 9. Module 7 - Menu, Navigation and Defect Detection

### 9.1 Objective

Validate application menu functionality, internal
navigation, external link configuration, application
state reset, authorization after logout, and known
application defects associated with problem_user.

### 9.2 Scenario Allocation

| Scenario Category | Planned | Automated |
|---|---:|---:|
| Menu and Navigation | 5 | 5 |
| Dedicated Defect Detection | 2 | 2 |
| **Total** | **7** | **7** |

### 9.3 Preconditions

#### Menu and Navigation Tests

- SauceDemo is accessible.
- The user is authenticated as standard_user.
- A valid authentication storage state is available.
- The initial shopping cart is empty.
- The application menu is initially closed.
- Each test starts with an independent browser context.

#### Defect Detection Tests

- SauceDemo is accessible.
- The problem_user account is available.
- Tests start with an empty authentication storage state.
- The user logs in through the Login Page Object.
- The inventory contains the expected six products.
- The initial shopping cart is empty.
- Expected product data is available in products.json.

### 9.4 Test Scenario Coverage

| Test ID | Test Scenario | Priority | Tags | Expected Business Result | Status |
|---|---|---|---|---|---|
| MENU-001 | Verify menu opening closing and available options | Medium | Smoke, Regression | Menu opens, displays all options, and closes correctly | Passed |
| MENU-002 | Verify All Items navigation from shopping cart | High | Regression | Inventory opens without losing cart contents | Passed |
| MENU-003 | Verify About link destination | Medium | Regression | About link contains the correct external destination | Passed |
| MENU-004 | Verify Reset App State clears shopping cart contents | High | Smoke, Regression | Shopping cart becomes empty and inventory state is restored after navigation | Passed |
| MENU-005 | Verify protected inventory access is blocked after logout | High | Smoke, Regression | Unauthorized inventory access is prevented after logout | Passed |
| DEF-001 | Verify correct inventory product images for problem user | High | Defect | Every product displays its corresponding image | Expected Failure - BUG-001 |
| DEF-002 | Verify Bolt T-Shirt can be added to cart by problem user | High | Defect | Selected product is successfully added to cart | Expected Failure - BUG-002 |

Expected Failure indicates that a known application
defect was reproduced.

It does not indicate correct application behavior.

### 9.5 Application Menu Locators

| Element | Test ID or Locator |
|---|---|
| Open menu button | Role: button, name: Open Menu |
| Close menu button | Role: button, name: Close Menu |
| All Items link | inventory-sidebar-link |
| About link | about-sidebar-link |
| Logout link | logout-sidebar-link |
| Reset App State link | reset-sidebar-link |

### 9.6 Expected Menu Options

| Menu Option | Expected Behavior |
|---|---|
| All Items | Navigate to inventory |
| About | Provide the Sauce Labs website destination |
| Logout | End authenticated session and return to login |
| Reset App State | Clear shopping cart state |

Expected About destination:

`https://saucelabs.com/`

Expected All Items destination:

`/inventory.html`

Expected Logout destination:

`/`

### 9.7 Common Menu Test Preconditions

The test.beforeEach() hook:

1. Opens authenticated inventory.
2. Verifies inventory URL and title.
3. Verifies all six expected products.
4. Verifies the initial empty cart.
5. Verifies the application menu is closed.
6. Verifies the Open Menu button is available.

### 9.8 MENU-001 - Menu Opening and Closing

Classification:

- Functional testing.
- Smoke testing.
- Regression testing.
- UI state transition testing.

Validation coverage:

- Open the application menu.
- Verify All Items is visible and enabled.
- Verify About is visible and enabled.
- Verify Logout is visible and enabled.
- Verify Reset App State is visible and enabled.
- Verify exact menu option texts.
- Verify each option exists exactly once.
- Verify Close Menu button availability.
- Close the menu.
- Verify menu options become hidden.
- Verify Close Menu button becomes hidden.
- Verify Open Menu button becomes available.
- Verify inventory remains accessible.
- Reopen the menu.
- Verify all menu options again.
- Close the menu and verify the final closed state.

Expected transition:

`Closed Menu -> Open Menu -> Closed Menu -> Reopen -> Close`

### 9.9 MENU-002 - All Items Navigation

Selected products:

- Sauce Labs Backpack.
- Sauce Labs Bike Light.

Validation coverage:

- Verify the initial empty cart.
- Add both selected products.
- Verify incremental badge updates.
- Open the shopping cart.
- Verify exact original cart products.
- Open the application menu.
- Click All Items.
- Verify inventory URL and title.
- Verify all six products.
- Ensure the menu is closed.
- Verify cart badge remains 2.
- Verify selected product Remove buttons.
- Verify unselected product Add to cart buttons.
- Verify product button availability and expected text.

Expected workflow:

`Inventory -> Add Products -> Cart -> All Items -> Inventory`

Expected result:

All Items navigation does not remove existing cart
contents.

### 9.10 MENU-003 - About Link Destination

Validation coverage:

- Open the application menu.
- Verify all expected menu options.
- Verify the About link is visible.
- Verify its exact href attribute.
- Close the application menu.
- Verify inventory remains accessible.

Expected href:

`https://saucelabs.com/`

The test validates the link destination without loading
the third-party website.

This avoids making the functional regression dependent
on external website availability.

Actual third-party navigation and external website
functionality are outside this scenario's scope.

### 9.11 MENU-004 - Reset App State

Selected products:

- Sauce Labs Backpack.
- Sauce Labs Bike Light.

Validation coverage:

- Verify the initial empty cart.
- Add both products.
- Verify the badge displays 2.
- Capture the populated inventory state.
- Open the application menu.
- Click Reset App State.
- Verify inventory URL remains unchanged.
- Verify cart badge disappears.
- Close the application menu if necessary.
- Collect immediate inventory button states.
- Capture the post-reset screenshot.
- Open the shopping cart.
- Verify cart URL and title.
- Verify exactly zero cart items.
- Verify the badge remains absent.
- Click Continue Shopping.
- Verify inventory URL and title.
- Verify all Add to cart buttons are restored.
- Verify all Remove buttons are absent.
- Reload inventory.
- Verify empty cart state persists.
- Verify restored inventory button states.

Expected cart transition:

`0 -> 1 -> 2 -> Reset App State -> 0`

#### Reset State Evidence

The scenario generates:

- Before Reset App State screenshot.
- Immediate Reset Button States JSON attachment.
- Immediately After Reset screenshot.

Immediate inventory button states are collected as
observational evidence.

Immediate button restoration is not a mandatory
assertion in the current implementation.

Button restoration is asserted after navigation back
to inventory and after page reload.

No additional defect is claimed from the observational
reset-state evidence.

### 9.12 MENU-005 - Protected Access After Logout

Classification:

- Functional testing.
- Negative authorization testing.
- Smoke testing.
- Regression testing.

Validation coverage:

- Log out from an authenticated session.
- Verify navigation to the login page.
- Verify username input visibility.
- Verify password input visibility.
- Verify Login button visibility.
- Attempt direct access to protected inventory.
- Verify redirection to the login page.
- Verify authorization error visibility.
- Verify the exact expected authorization error.
- Verify Login button remains enabled.
- Verify inventory products are not displayed.

Expected authorization error:

`Epic sadface: You can only access '/inventory.html' when you are logged in.`

Expected workflow:

`Authenticated Inventory -> Logout -> Login`

`-> Attempt Protected URL -> Access Denied`

This scenario differs from AUTH-007.

AUTH-007 validates unauthorized access without prior
authentication.

MENU-005 validates unauthorized access after ending
an existing authenticated session.

### 9.13 Defect Detection Authentication Strategy

The dedicated defect suite explicitly starts with
empty authentication storage.

```typescript
test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});
```

The defect suite logs in using problem_user.

The standard_user authentication storage state
is not reused for defect detection.

This prevents the incorrect user account from being
used during the dedicated defect tests.

### 9.14 Common Defect Test Preconditions

Each defect test independently:

1. Opens the login page.
2. Verifies the login URL.
3. Verifies login form availability.
4. Logs in using problem_user.
5. Verifies inventory navigation.
6. Verifies the Products title.
7. Verifies all six expected products are present.
8. Verifies the shopping cart link is visible.
9. Verifies the shopping cart is initially empty.
10. Attaches the defect test environment information.

Environment attachment information includes:

- Username.
- Browser project.
- Application URL.
- Execution timestamp.

### 9.15 DEF-001 - Incorrect Product Image Detection

Linked defect:

`BUG-001`

Related requirement:

`REQ-INV-003`

Target account:

`problem_user`

Classification:

- Functional defect detection.
- Product data integrity testing.
- Image mapping validation.
- Expected failure testing.

Validation coverage:

- Verify all six expected product cards.
- Identify each product by its exact expected name.
- Verify product identity and visibility.
- Verify exactly one product image.
- Verify image visibility.
- Verify successful image loading.
- Extract the actual image source.
- Normalize the image URL pathname.
- Retrieve the expected source from products.json.
- Compare expected and actual image sources.
- Collect mismatched product images.
- Count unique actual image sources.
- Attach image comparison information.
- Capture a full inventory screenshot.
- Assert that the mismatch array is empty.

Expected image comparison result:

```typescript
[]
```

Actual Chromium result:

An array containing six image mapping mismatches.

| Metric | Expected | Actual |
|---|---:|---:|
| Products inspected | 6 | 6 |
| Correct product images | 6 | 0 |
| Incorrect product images | 0 | 6 |
| Unique displayed images | 6 | 1 |
| Affected product percentage | 0% | 100% |

All six products display the same incorrect dog image.

The image itself loads successfully.

The issue is incorrect image mapping, not a broken
image loading condition.

### 9.16 DEF-001 - Affected Product Matrix

| Product | Expected Image | Actual Image | Business Result |
|---|---|---|---|
| Sauce Labs Backpack | Backpack image | Dog image | Failed |
| Sauce Labs Bike Light | Bike Light image | Dog image | Failed |
| Sauce Labs Bolt T-Shirt | T-Shirt image | Dog image | Failed |
| Sauce Labs Fleece Jacket | Fleece Jacket image | Dog image | Failed |
| Sauce Labs Onesie | Onesie image | Dog image | Failed |
| Test.allTheThings() T-Shirt (Red) | Red T-Shirt image | Dog image | Failed |

### 9.17 DEF-001 - Business Assertion

```typescript
expect(
  mismatchedImages,
  'Every product should display its own expected image'
).toEqual([]);
```

The expected assertion represents correct application
behavior.

The assertion is not modified to accept incorrect images.

### 9.18 DEF-001 - Expected Failure Strategy

```typescript
const knownDefectSignature =
  uniqueActualImages === 1 &&
  mismatchedImages.length > 0;

const correctBehavior =
  mismatchedImages.length === 0;

test.fail(
  knownDefectSignature || correctBehavior,
  'BUG-001: Problem user displays the same incorrect product image.'
);
```

The expected failure annotation is applied after
preconditions and evidence collection.

If the known defect signature is reproduced, the
business assertion fails as expected.

If no image mismatches are detected, the annotated
test unexpectedly passes its business assertion.

This requires investigation and removal of the
known-defect annotation after a verified fix.

Other mismatch patterns remain unexpected failures.

The current signature checks shared image sources
and mismatches. The exact dog image asset is confirmed
through the reviewed execution evidence rather than
explicitly matched by the signature.

### 9.19 DEF-001 - Evidence Attachments

| Attachment | Purpose |
|---|---|
| Defect Test Environment | Identify browser, account, and execution |
| Product Image Comparison | Compare expected and actual image sources |
| Problem User Inventory Screenshot | Provide visual reproduction evidence |
| Assertion Error | Identify the failed business expectation |
| Test Steps | Identify successful preconditions and failing validation |

The Chromium evidence confirms all six image
mismatches and the duplicated dog image.

Firefox and WebKit reproducibility was confirmed
by the project owner.

### 9.20 DEF-002 - Product Addition Defect Detection

Linked defect:

`BUG-002`

Related requirement:

`REQ-CART-001`

Target account:

`problem_user`

Target product:

`Sauce Labs Bolt T-Shirt`

| Product Attribute | Value |
|---|---|
| Product ID | 1 |
| Product Name | Sauce Labs Bolt T-Shirt |
| Expected Price | $15.99 |
| Initial Button | Add to cart |
| Expected Button After Addition | Remove |

Validation coverage:

- Verify the target product exists exactly once.
- Verify target product visibility.
- Verify expected product name.
- Verify expected product price.
- Verify Add to cart is visible and enabled.
- Verify Remove is initially absent.
- Verify the initial shopping cart is empty.
- Capture the initial inventory state.
- Click Add to cart.
- Verify inventory URL remains unchanged.
- Capture the inventory state after clicking.
- Collect Add and Remove button visibility.
- Collect shopping cart badge values.
- Open the shopping cart.
- Verify cart URL and title.
- Collect actual cart product names.
- Compare expected and actual cart states.
- Attach the comparison information.
- Capture the cart screenshot.
- Assert correct business behavior.

### 9.21 DEF-002 - Expected Assertion Data

```json
{
  "addButtonVisible": false,
  "removeButtonVisible": true,
  "badgeTexts": ["1"],
  "cartProducts": ["Sauce Labs Bolt T-Shirt"]
}
```

### 9.22 DEF-002 - Actual Assertion Data

```json
{
  "addButtonVisible": true,
  "removeButtonVisible": false,
  "badgeTexts": [],
  "cartProducts": []
}
```

The actual result was observed in the Chromium
assertion failure details.

### 9.23 DEF-002 - Expected vs Actual Matrix

| Validation | Expected | Actual | Business Result |
|---|---|---|---|
| Add to cart button visible | False | True | Failed |
| Remove button visible | True | False | Failed |
| Cart badge | 1 | Absent | Failed |
| Cart item count | 1 | 0 | Failed |
| Target product in cart | Present | Absent | Failed |

The customer cannot proceed to checkout with the
affected product because it is not added to the cart.

### 9.24 DEF-002 - Business Assertion

```typescript
expect(
  actualResult,
  'Adding an eligible product should update the button, badge and cart contents'
).toEqual(expectedResult);
```

The expected result represents a successful shopping
cart operation.

The empty cart is not accepted as correct application
behavior.

### 9.25 DEF-002 - Expected Failure Strategy

```typescript
const knownDefectSignature =
  actualResult.addButtonVisible &&
  !actualResult.removeButtonVisible &&
  actualResult.badgeTexts.length === 0 &&
  actualResult.cartProducts.length === 0;

const correctBehavior =
  !actualResult.addButtonVisible &&
  actualResult.removeButtonVisible &&
  actualResult.badgeTexts.length === 1 &&
  actualResult.badgeTexts[0] === '1' &&
  actualResult.cartProducts.length === 1 &&
  actualResult.cartProducts[0] ===
    boltTShirt.name;

test.fail(
  knownDefectSignature || correctBehavior,
  'BUG-002: Problem user cannot add Sauce Labs Bolt T-Shirt to the cart.'
);
```

Only the known defect signature or the fully corrected
business result activates the expected failure annotation.

Unrelated state mismatches remain unexpected failures.

### 9.26 DEF-002 - Evidence Attachments

| Attachment | Purpose |
|---|---|
| Defect Test Environment | Identify execution environment |
| Before Adding Bolt T-Shirt | Capture initial product state |
| After Clicking Add to Cart | Capture post-action inventory state |
| Add to Cart Defect Comparison | Compare expected and actual state |
| Cart Contents After Add Attempt | Capture actual cart contents |
| Assertion Error | Identify the failed business assertion |
| Test Steps | Identify successful interactions and final failure |

The Chromium assertion comparison and test steps
were reviewed.

The original application screenshot thumbnails did not
render in the supplied DEF-002 report screenshot.

The assertion data nevertheless confirms the unchanged
button state, absent badge, and empty cart.

Firefox and WebKit reproducibility was confirmed
by the project owner.

### 9.27 Expected Failure Versus Unexpected Failure

| Outcome | Meaning |
|---|---|
| Normal Pass | Application behavior matches expectations |
| Expected Failure | Known application defect is reproduced |
| Unexpected Pass | Known defect may have been corrected |
| Unexpected Failure | New defect, automation issue, or environment issue requires investigation |
| Skipped Test | Test does not execute |

The defect suite uses test.fail() rather than
test.skip() because defect reproduction must remain
part of the execution.

The expected failure annotation is applied immediately
before the relevant business assertion.

Authentication, navigation, locator, and evidence
collection failures occurring earlier in the test
are not intentionally accepted as known defect outcomes.

This strategy reduces the risk of hiding unrelated
automation failures.

### 9.28 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| MENU-001 | Passed | Passed | Passed |
| MENU-002 | Passed | Passed | Passed |
| MENU-003 | Passed | Passed | Passed |
| MENU-004 | Passed | Passed | Passed |
| MENU-005 | Passed | Passed | Passed |
| DEF-001 | Expected Failure | Expected Failure | Expected Failure |
| DEF-002 | Expected Failure | Expected Failure | Expected Failure |

Detailed Chromium defect evidence was reviewed.

Firefox and WebKit defect reproduction outcomes
were confirmed by the project owner and are consistent
with the successful aggregate regression result.

### 9.29 Recorded Menu Execution Durations

| Test ID | Chromium | Firefox | WebKit |
|---|---:|---:|---:|
| MENU-001 | 5.5s | 8.8s | 7.2s |
| MENU-002 | 5.6s | 8.1s | 7.3s |
| MENU-003 | 3.7s | 7.0s | 5.1s |
| MENU-004 | 6.6s | 11.7s | 10.3s |
| MENU-005 | 2.7s | 4.8s | 4.4s |

### 9.30 Recorded Defect Execution Durations

| Test ID | Chromium | Firefox | WebKit |
|---|---:|---:|---:|
| DEF-001 | 2.7s | 6.0s | 3.7s |
| DEF-002 | 2.0s | 4.9s | 3.1s |

These durations were recorded in the supplied
Playwright HTML report listing.

They describe a specific regression execution
and are not formal performance benchmarks.

### 9.31 Module Execution Summary

| Metric | Result |
|---|---:|
| Planned Scenarios | 7 |
| Automated Scenarios | 7 |
| Menu and Navigation Scenarios | 5 |
| Defect Detection Scenarios | 2 |
| Browser Engines | 3 |
| Normal Passed Executions | 15 |
| Expected Defect Failure Executions | 6 |
| Total Business Executions | 21 |
| Successful Playwright Outcomes | 21 |
| Unexpected Failures | 0 |
| Confirmed Unique Defects | 2 |
| Module Automation Coverage | 100% |

Authentication setup is excluded from the module's
business scenario count.

### 9.32 Requirement Traceability Matrix

| Requirement ID | Requirement | Test ID | Coverage | Business Result |
|---|---|---|---|---|
| REQ-MENU-001 | Allow the menu to open, display all options, and close | MENU-001 | Covered | Passed |
| REQ-MENU-002 | Navigate to inventory without losing cart contents | MENU-002 | Covered | Passed |
| REQ-MENU-003 | Provide the correct About link destination | MENU-003 | Covered | Passed |
| REQ-MENU-004 | Reset the shopping cart and restore its empty state | MENU-004 | Covered | Passed |
| REQ-MENU-005 | Prevent protected inventory access after logout | MENU-005 | Covered | Passed |
| REQ-INV-003 | Display correct product images for the tested user account | DEF-001 | Covered | Failed - BUG-001 |
| REQ-CART-001 | Allow successful addition of an eligible product | DEF-002 | Covered | Failed - BUG-002 |

DEF-001 and DEF-002 reuse existing functional
requirements instead of introducing separate
business requirements solely for defective behavior.

### 9.33 Framework Implementation

| File | Responsibility |
|---|---|
| components/Menu.ts | Reusable menu locators and actions |
| tests/menu/menu.spec.ts | Five standard menu and navigation scenarios |
| tests/defects/defects.spec.ts | Two dedicated known-defect scenarios |
| fixtures/testFixtures.ts | Reused existing custom fixtures |
| test-data/users.json | Reused existing demonstration user data |
| test-data/products.json | Reused expected product information |
| pages/LoginPage.ts | Reused direct login and login error validation |
| pages/InventoryPage.ts | Reused product identification and cart actions |
| pages/CartPage.ts | Reused actual cart content validation |
| components/ShoppingCart.ts | Reused shopping cart navigation and badge |

### 9.34 Menu Component Methods

| Method | Responsibility |
|---|---|
| open() | Open the application menu |
| close() | Close the application menu |
| goToAllItems() | Navigate to complete inventory |
| goToAbout() | Follow the About link |
| resetAppState() | Reset shopping cart state |
| logout() | End the current authenticated session |

The About test validates href without calling
goToAbout() to load the external website.

Existing menuButton, logoutLink, open(), and logout()
interfaces are preserved for authentication tests.

### 9.35 Reusable Menu Assertion Helpers

| Helper Function | Responsibility |
|---|---|
| getProductById() | Retrieve expected product information |
| verifyInventoryPage() | Validate inventory readiness |
| verifyCartBadge() | Validate cart badge state |
| verifyMenuOptions() | Validate all four menu options |
| verifyMenuClosed() | Validate closed menu state |
| addSelectedProducts() | Prepare two-product cart |
| verifyCartContents() | Validate expected cart products |
| verifyInventoryProductStates() | Validate product-specific button states |

### 9.36 Refactoring and Optimization

- Extended the reusable Menu component.
- Preserved existing authentication compatibility.
- Added five menu and navigation tests.
- Added two dedicated defect detection tests.
- Separated standard and defective user accounts.
- Reused existing Page Objects and fixtures.
- Reused centralized JSON datasets.
- Used explicit empty storage state for defect tests.
- Used conditional expected failure annotations.
- Preserved correct business assertions.
- Added expected versus actual evidence attachments.
- Added product image source comparison.
- Added screenshot evidence collection.
- Added defect environment information.
- Added defect-specific test tagging.
- Preserved all previous 38 business scenarios.
- Completed all 45 planned scenarios.

### 9.37 Scope Limitations

- Actual external website availability is not tested.
- Full external About navigation is not independently tested.
- Immediate inventory button restoration after Reset App State
  is observational rather than an asserted requirement.
- Special-user defect detection covers two selected defects.
- All possible defects associated with problem_user are not tested.
- Other special SauceDemo accounts are outside the selected scope.
- Defect reproduction is not claimed across every OS or device.
- No additional application defect is included in the final register.

The defined Phase 7 scope contains five menu scenarios
and two defect detection scenarios.

---

## 10. Confirmed Application Defects

### 10.1 Defect Register

| Bug ID | Title | Module | Severity | Priority | Linked Test | Status |
|---|---|---|---|---|---|---|
| BUG-001 | All six inventory products display the same incorrect dog image for problem user | Inventory | Medium | High | DEF-001 | Open - Confirmed |
| BUG-002 | Clicking Add to cart for Sauce Labs Bolt T-Shirt does not add the product for problem user | Shopping Cart | High | High | DEF-002 | Open - Confirmed |

Total confirmed unique application defects:

`2`

Both defects are intentionally introduced demonstration
defects associated with the SauceDemo problem_user account.

They are documented as reproduced application behavior
for software testing practice and portfolio purposes.

### 10.2 Severity Distribution

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 1 |
| Medium | 1 |
| Low | 0 |
| **Total** | **2** |

### 10.3 Priority Distribution

| Priority | Count |
|---|---:|
| High | 2 |
| Medium | 0 |
| Low | 0 |
| **Total** | **2** |

Severity and priority are portfolio-project assessments
based on the observed functional and business impact.

### 10.4 Defect Cross-Browser Reproduction Matrix

| Bug ID | Chromium | Firefox | WebKit | Affected Browser Engines |
|---|---|---|---|---:|
| BUG-001 | Reproduced | Reproduced | Reproduced | 3 |
| BUG-002 | Reproduced | Reproduced | Reproduced | 3 |

Chromium assertion and execution evidence was reviewed.

Firefox and WebKit reproduction was confirmed by
the project owner.

### 10.5 Unique Defects Versus Defect Executions

| Metric | Count |
|---|---:|
| Unique Defect IDs | 2 |
| Browser Engines | 3 |
| Defect Detection Executions | 6 |
| Confirmed Defect Reproductions | 6 |
| Unexpected Defect Test Failures | 0 |

Calculation:

`2 unique defects x 3 browser engines = 6 defect executions`

The six reproductions represent two unique defects,
not six different application defects.

### 10.6 BUG-001 - Inventory Image Mapping

| Field | Details |
|---|---|
| Bug ID | BUG-001 |
| User | problem_user |
| Affected Page | /inventory.html |
| Linked Test | DEF-001 |
| Related Requirement | REQ-INV-003 |
| Severity | Medium |
| Priority | High |
| Products Inspected | 6 |
| Incorrect Product Images | 6 |
| Unique Actual Images | 1 |
| Affected Product Percentage | 100% |
| Status | Open - Confirmed |

Expected behavior:

Every inventory product displays its own corresponding
product image.

Actual behavior:

All six inventory products display the same incorrect
dog image.

Business impact:

- Incorrect product identification.
- Misleading product presentation.
- Reduced catalog reliability.
- Potential customer confusion.

Detailed bug report:

[BUG-001](bug-reports/BUG-001.md)

### 10.7 BUG-002 - Product Addition Failure

| Field | Details |
|---|---|
| Bug ID | BUG-002 |
| User | problem_user |
| Affected Pages | /inventory.html, /cart.html |
| Linked Test | DEF-002 |
| Related Requirement | REQ-CART-001 |
| Product | Sauce Labs Bolt T-Shirt |
| Product ID | 1 |
| Severity | High |
| Priority | High |
| Expected Cart Item Count | 1 |
| Actual Cart Item Count | 0 |
| Status | Open - Confirmed |

Expected behavior:

Clicking Add to cart adds the selected product,
changes the button to Remove, and displays cart badge 1.

Actual behavior:

The Add to cart button remains visible, the Remove
button does not appear, the badge is absent, and
the shopping cart remains empty.

Business impact:

- Prevents purchasing the affected product.
- Interrupts an essential e-commerce workflow.
- Creates a misleading interactive button state.
- May result in lost sales.

Detailed bug report:

[BUG-002](bug-reports/BUG-002.md)

### 10.8 Defect Evidence Status

| Evidence | BUG-001 | BUG-002 |
|---|---|---|
| Chromium expected failure annotation | Reviewed | Reviewed |
| Chromium assertion failure details | Reviewed | Reviewed |
| Chromium execution steps | Reviewed | Reviewed |
| Original application screenshot | Reviewed | Not visually reviewed |
| Firefox reproduction | Owner-confirmed | Owner-confirmed |
| WebKit reproduction | Owner-confirmed | Owner-confirmed |
| Detailed Markdown bug report | Prepared | Prepared |
| Resolution verified | No | No |

Original evidence files should be retained separately
from the generated Playwright report.

Repository screenshot storage is not confirmed by
this document.

### 10.9 Defect Lifecycle Status

Both defects have been:

- Identified through automated testing.
- Reproduced.
- Compared against correct business requirements.
- Classified by severity and priority.
- Linked to automated test IDs.
- Documented in professional defect reports.

Neither defect has been verified as resolved.

The project does not modify the external SauceDemo
application to fix intentionally introduced defects.

### 10.10 Defect Retesting Strategy

After an application fix:

1. Execute the affected defect scenario.
2. Verify correct business behavior.
3. Review the unexpected pass outcome.
4. Confirm the original defect no longer reproduces.
5. Remove the expected failure annotation.
6. Execute the scenario again.
7. Execute related standard-user regression tests.
8. Perform cross-browser retesting.
9. Update the defect register.
10. Close the defect only after verified resolution.

---

## 11. Dependency Security and Faker.js Integration

### 11.1 Dependency Configuration

| Property | Value |
|---|---|
| Package | @faker-js/faker |
| Initial Installed Version | 9.9.0 |
| Current Installed Version | 10.6.0 |
| Dependency Type | Development Dependency |
| Version Strategy | Exact Version Pinning |
| Security Verification | npm audit |

### 11.2 Identified Dependency Vulnerability

| Field | Details |
|---|---|
| Issue ID | TECH-DEP-001 |
| Affected Package | @faker-js/faker |
| Initial Version | 9.9.0 |
| Affected Range Reported by npm | 10.4.0 and earlier |
| Severity | High |
| Vulnerability Category | Arbitrary code execution |
| Affected Function | helpers.fake |
| Advisory ID | GHSA-qxc2-j82w-r537 |
| Resolution | Upgrade Faker.js to 10.6.0 |
| Status | Resolved at recorded audit |

Advisory:

https://github.com/advisories/GHSA-qxc2-j82w-r537

The automation framework does not currently use
helpers.fake().

No exploitation was attempted.

This dependency security issue is separate from the
two confirmed SauceDemo application defects.

### 11.3 Initial Installation

```powershell
npm install --save-dev --save-exact @faker-js/faker@9.9.0
```

Observed result:

```text
1 high severity vulnerability
```

### 11.4 Vulnerability Investigation

```powershell
npm audit
```

Recorded audit details:

```text
@faker-js/faker <=10.4.0
Severity: high

Faker: helpers.fake exploitable into arbritary code execution

fix available via npm audit fix --force

Will install @faker-js/faker@10.6.0,
which is a breaking change

1 high severity vulnerability
```

### 11.5 Resolution Strategy

Executed targeted upgrade:

```powershell
npm install --save-dev --save-exact @faker-js/faker@10.6.0
```

Reasons for selecting a targeted upgrade:

- Address the identified vulnerable dependency.
- Avoid unnecessary unrelated dependency changes.
- Make the upgraded version explicit.
- Maintain reproducible dependency installation.
- Verify compatibility after the major-version upgrade.
- Preserve existing automation functionality.

The unrestricted forced audit fix was not used.

### 11.6 Observed Security Result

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
dependency tree and advisory database at that time.

It does not guarantee that future vulnerabilities
will not be discovered.

### 11.7 Compatibility Verification

| Verification | Method | Result |
|---|---|---|
| Installed package version | npm ls @faker-js/faker | Confirmed |
| Dependency security | npm audit | 0 reported at recorded audit |
| TypeScript compatibility | npx tsc --noEmit | Completion confirmed |
| Runtime compatibility | Node.js smoke check | Completion confirmed |
| Dynamic name generation | Faker person methods | Confirmed |
| Postal code generation | Faker location method | Confirmed |
| Framework regression | npx playwright test | Successful execution recorded |

### 11.8 Runtime Verification Command

```powershell
node -e "const { faker } = require('@faker-js/faker'); console.log({ firstName: faker.person.firstName(), lastName: faker.person.lastName(), postalCode: faker.location.zipCode('#####') });"
```

Actual synthetic values vary between executions.

### 11.9 Dependency Maintenance Policy

- Maintain explicit dependency versions where appropriate.
- Commit package.json and package-lock.json together.
- Review dependency upgrade release notes.
- Execute npm audit periodically.
- Investigate identified vulnerabilities.
- Avoid blindly using npm audit fix --force.
- Verify TypeScript after dependency changes.
- Verify runtime compatibility after major upgrades.
- Execute cross-browser regression.
- Use npm ci for reproducible CI and Docker installations.

No additional package was required during Phase 6
or Phase 7.

A fresh Phase 7 audit output has not been supplied.

The last directly observed audit result remains
zero reported vulnerabilities.

---

## 12. Consolidated Execution Summary

### 12.1 Module Execution Results

| Module | Scenarios | Chromium | Firefox | WebKit | Executions |
|---|---:|---:|---:|---:|---:|
| Authentication | 8 | 8 | 8 | 8 | 24 |
| Inventory and Sorting | 7 | 7 | 7 | 7 | 21 |
| Product Details | 5 | 5 | 5 | 5 | 15 |
| Shopping Cart | 6 | 6 | 6 | 6 | 18 |
| Checkout Information | 6 | 6 | 6 | 6 | 18 |
| Checkout Overview and Completion | 6 | 6 | 6 | 6 | 18 |
| Menu and Navigation | 5 | 5 | 5 | 5 | 15 |
| Defect Detection | 2 | 2 | 2 | 2 | 6 |
| **Total Business Executions** | **45** | **45** | **45** | **45** | **135** |

Authentication setup:

`1 additional execution`

Final execution count:

`135 + 1 = 136`

### 12.2 Actual Final Terminal Output

Execution command:

```powershell
npx playwright test
```

Recorded terminal result:

```text
Running 136 tests using 6 workers
  136 passed (2.6m)

To open last HTML report run:

  npx playwright show-report
```

The terminal result was provided after completing
Phase 7 implementation.

### 12.3 Browser-Specific Execution Summary

| Browser Engine | Normal Business Passes | Expected Failures | Unexpected Failures | Total Business Executions |
|---|---:|---:|---:|---:|
| Chromium | 43 | 2 | 0 | 45 |
| Firefox | 43 | 2 | 0 | 45 |
| WebKit | 43 | 2 | 0 | 45 |
| **Total** | **129** | **6** | **0** | **135** |

The authentication setup execution is counted separately.

### 12.4 Final Regression Outcome Classification

| Outcome | Count |
|---|---:|
| Normal Business Passed Executions | 129 |
| Authentication Setup Passed Execution | 1 |
| Total Normal Passed Executions | 130 |
| Expected Defect Failures | 6 |
| Unexpected Failures | 0 |
| Successful Playwright Outcomes | 136 |
| Total Executions | 136 |

Playwright includes expected failures in successful
test outcomes when the expected failure condition
is satisfied.

Therefore:

`136 successful test outcomes != 136 correct application behaviors`

### 12.5 Execution Outcome Metrics

| Metric | Calculation | Result |
|---|---|---:|
| Planned Scenario Automation Coverage | 45 / 45 x 100 | 100% |
| Successful Playwright Outcome Rate | 136 / 136 x 100 | 100% |
| Standard Functional Pass Rate | 129 / 129 x 100 | 100% |
| Business Assertion Pass Rate Across All Executions | 129 / 135 x 100 | 95.56% |
| Known Defect Failure Share | 6 / 135 x 100 | 4.44% |
| Unexpected Failure Rate | 0 / 136 x 100 | 0% |

Authentication setup is excluded from business
assertion metrics.

These metrics must not be interpreted as evidence
that the entire application is defect-free.

### 12.6 Execution Growth by Phase

| Phase | Automated Scenarios | Business Executions | Setup | Total Executions |
|---|---:|---:|---:|---:|
| Phase 1 | 8 | 24 | 1 | 25 |
| Phase 2 | 15 | 45 | 1 | 46 |
| Phase 3 | 20 | 60 | 1 | 61 |
| Phase 4 | 26 | 78 | 1 | 79 |
| Phase 5 | 32 | 96 | 1 | 97 |
| Phase 6 | 38 | 114 | 1 | 115 |
| Phase 7 | 45 | 135 | 1 | 136 |

Historical setup-inclusive counts use the current
authentication setup execution model.

### 12.7 Execution Evidence

Evidence reviewed:

- Final terminal regression output.
- Full HTML report test listing.
- Registered test IDs and browser projects.
- Browser-specific scenario execution durations.
- Chromium DEF-001 expected failure annotation.
- Chromium DEF-001 assertion mismatch details.
- Chromium DEF-001 execution steps.
- Full inventory screenshot showing incorrect images.
- Chromium DEF-002 expected failure annotation.
- Chromium DEF-002 expected versus actual assertion data.
- Chromium DEF-002 execution steps.

Firefox and WebKit individual defect reproduction
was additionally confirmed by the project owner.

### 12.8 Execution Performance Context

| Metric | Recorded Result |
|---|---|
| Total Executions | 136 |
| Parallel Workers | 6 |
| Browser Engines | 3 |
| Overall Duration | 2.6 minutes |
| Unexpected Failures | 0 |

Execution duration depends on:

- Hardware resources.
- Browser engine.
- Network conditions.
- Application response time.
- Worker allocation.
- Test complexity.
- Reporting overhead.

A single regression duration is not sufficient
to establish a performance benchmark or long-term
test stability metric.

---

## 13. Test Execution Strategy

### 13.1 Playwright Project Configuration

| Project | Responsibility |
|---|---|
| setup | Generate authenticated storage state |
| chromium | Isolated authentication and defect tests |
| firefox | Isolated authentication and defect tests |
| webkit | Isolated authentication and defect tests |
| chromium-authenticated | Authenticated standard business tests |
| firefox-authenticated | Authenticated standard business tests |
| webkit-authenticated | Authenticated standard business tests |

Authenticated browser projects depend on the
authentication setup project.

Storage state location:

`playwright/.auth/standard-user.json`

Generated authentication state must remain excluded
from version control.

### 13.2 Test Isolation Strategy

- Authentication tests use fresh browser contexts.
- Standard business tests reuse authenticated storage state.
- Defect tests use explicitly empty storage state.
- Defect tests log in using problem_user.
- Every business test receives an independent context.
- Tests do not share shopping cart mutations.
- Cart and checkout tests establish their own preconditions.
- Empty initial cart state is verified before additions.
- Customer data is generated per test fixture instance.
- Negative data does not mutate original valid data.
- Expected financial results come from static expected data.
- No fixed business test execution order is required.

### 13.3 Test Classification

| Classification | Status |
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
| Financial Calculation Testing | Implemented |
| Order Confirmation Testing | Implemented |
| Post-Purchase State Validation | Implemented |
| Authenticated Purchase E2E Testing | Implemented |
| Menu and Navigation Testing | Implemented |
| Authorization After Logout | Implemented |
| Dedicated Defect Detection | Implemented |
| Expected Failure Testing | Implemented |
| Dependency Security Verification | Performed |
| API Testing | Outside Current Scope |
| Performance Testing | Outside Current Scope |
| Application Security Testing | Outside Current Scope |

### 13.4 Test Design Techniques

| Technique | Application |
|---|---|
| Positive Testing | Valid authentication and successful purchase |
| Negative Testing | Invalid credentials and missing checkout fields |
| State Transition Testing | Cart changes, menu opening, cancellation, and reset |
| JSON Data-Driven Testing | Product and authentication data |
| Dynamic Data Generation | Faker-generated customer information |
| Equivalence Partitioning | Empty and non-empty required inputs |
| Boundary-Oriented Checks | Empty, single-item, and full-catalog cart states |
| Requirement-Based Testing | Requirement-to-test traceability |
| Recovery Testing | Correcting invalid checkout information |
| Independent Expected Result Calculation | Financial verification |
| End-to-End Workflow Testing | Authenticated purchase workflow |
| Defect-Oriented Testing | Known problem_user behaviors |
| Expected vs Actual Comparison | Product image and cart addition defects |
| Regression Testing | Re-execution after framework changes |

Complete boundary value analysis for input length
or tax rounding is not claimed.

### 13.5 Test Tag Strategy

| Tag | Purpose |
|---|---|
| @smoke | Selected critical business functionality |
| @regression | Standard functional regression coverage |
| @negative | Selected negative authentication scenarios |
| @e2e | Complete authenticated purchase workflow |
| @defect | Dedicated known-defect detection |

Not every negative scenario currently uses the
@negative tag.

Tag consistency may be reviewed during global
framework optimization.

### 13.6 Defect Test Execution Policy

- Known defects remain executable.
- Correct business assertions are preserved.
- Expected failure annotations are explicitly documented.
- Unrelated failures remain investigation candidates.
- Unexpected passes trigger defect retesting.
- Defect detection is separated from standard-user execution.
- Unique defects are counted separately from browser executions.

---

## 14. Framework Structure and Components

### 14.1 Page Objects

| File | Responsibility | Status |
|---|---|---|
| pages/LoginPage.ts | Authentication locators and actions | Implemented |
| pages/InventoryPage.ts | Inventory, sorting, navigation, and product actions | Implemented |
| pages/ProductDetailsPage.ts | Product details and cart actions | Implemented |
| pages/CartPage.ts | Cart item management and navigation | Implemented |
| pages/CheckoutInformationPage.ts | Checkout form and validation actions | Implemented |
| pages/CheckoutOverviewPage.ts | Order summary and purchase completion actions | Implemented |
| pages/CheckoutCompletePage.ts | Confirmation and Back Home navigation | Implemented |

Total Page Objects:

`7`

### 14.2 Reusable Components

| File | Responsibility |
|---|---|
| components/Menu.ts | Application menu interactions |
| components/ShoppingCart.ts | Cart link, badge, and navigation |

Total reusable components:

`2`

### 14.3 Test Data

| File | Responsibility |
|---|---|
| test-data/users.json | Demonstration user credentials and authentication test data |
| test-data/products.json | Independent expected product catalog |
| test-data/customerFactory.ts | Synthetic customer data generation |

Total test data files:

`3`

Static data provides expected application baselines.

Dynamic data provides synthetic customer inputs.

### 14.4 Utility Functions

| File | Responsibility |
|---|---|
| utils/priceCalculator.ts | Financial calculations and currency formatting |

### 14.5 Custom Fixtures

| Fixture | Responsibility |
|---|---|
| loginPage | Provide LoginPage instance |
| menu | Provide Menu component instance |
| inventoryPage | Provide InventoryPage instance |
| productDetailsPage | Provide ProductDetailsPage instance |
| shoppingCart | Provide ShoppingCart component instance |
| cartPage | Provide CartPage instance |
| checkoutInformationPage | Provide CheckoutInformationPage instance |
| checkoutOverviewPage | Provide CheckoutOverviewPage instance |
| checkoutCompletePage | Provide CheckoutCompletePage instance |
| customerData | Provide generated synthetic customer information |

Total custom fixtures:

`10`

Fixture definitions:

`fixtures/testFixtures.ts`

### 14.6 Current Test Suites

| Test File | Business Scenarios |
|---|---:|
| tests/auth/login.spec.ts | 8 |
| tests/inventory/inventory.spec.ts | 7 |
| tests/product-details/product-details.spec.ts | 5 |
| tests/cart/cart.spec.ts | 6 |
| tests/checkout-information/checkout-information.spec.ts | 6 |
| tests/checkout-overview/checkout-overview.spec.ts | 6 |
| tests/menu/menu.spec.ts | 5 |
| tests/defects/defects.spec.ts | 2 |
| tests/setup/auth.setup.ts | Authentication prerequisite |
| **Total Business Scenarios** | **45** |

Total registered test files including setup:

`9`

### 14.7 Framework Directory Structure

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
|   |   |-- login.spec.ts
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
|   |-- menu/
|   |   |-- menu.spec.ts
|   |-- defects/
|   |   |-- defects.spec.ts
|   |-- setup/
|       |-- auth.setup.ts
|
|-- docs/
|   |-- test-coverage.md
|   |-- bug-reports/
|       |-- BUG-001.md
|       |-- BUG-002.md
|
|-- playwright/
|   |-- .auth/
|       |-- standard-user.json
|
|-- .github/
|   |-- workflows/
|
|-- playwright.config.ts
|-- tsconfig.json
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
```

Generated authentication state, test results, and
report artifacts are not permanent source files.

The directory structure represents the primary
framework files and planned documentation locations.

### 14.8 Architecture Diagram

```mermaid
flowchart TD
    A[Playwright Test Runner] --> B[Business Test Suites]
    B --> C[Custom Fixtures]
    C --> D[Page Objects]
    C --> E[Reusable Components]
    C --> F[Customer Data Factory]
    B --> G[JSON Test Data]
    B --> H[Financial Utility]
    F --> I[Faker.js]
    D --> J[Application Under Test]
    E --> J
    A --> K[Authentication Setup]
    K --> L[Storage State]
    L --> C
    A --> M[Playwright HTML Report]
    B --> N[Defect Evidence]
    N --> O[Professional Bug Reports]
```

---

## 15. Test Execution Commands

Execute all commands from the project root.

### 15.1 TypeScript Validation

```powershell
npx tsc --noEmit
```

Expected result:

No TypeScript compilation errors.

### 15.2 Complete Test Discovery

```powershell
npx playwright test --list
```

Expected result:

```text
Total: 136 tests in 9 files
```

### 15.3 Complete Regression Suite

```powershell
npx playwright test
```

Recorded successful result:

```text
Running 136 tests using 6 workers
  136 passed (2.6m)
```

### 15.4 Authentication Tests

```powershell
npx playwright test tests/auth --project=chromium --project=firefox --project=webkit
```

Expected executions:

`24`

### 15.5 Inventory Tests

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions:

`22 including setup`

### 15.6 Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions:

`16 including setup`

### 15.7 Shopping Cart Tests

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions:

`19 including setup`

### 15.8 Checkout Information Tests

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions:

`19 including setup`

### 15.9 Checkout Overview Tests

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions:

`19 including setup`

### 15.10 Menu and Navigation Tests

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions:

`16 including setup`

### 15.11 Dedicated Defect Detection

```powershell
npx playwright test tests/defects/defects.spec.ts --project=chromium --project=firefox --project=webkit
```

Expected outcomes:

`6 expected defect failure outcomes`

### 15.12 Standard Regression Without Known Defects

```powershell
npx playwright test --grep-invert @defect
```

Expected executions:

`130 including authentication setup`

### 15.13 Execute Only Defect Tests

```powershell
npx playwright test --grep @defect
```

Expected executions:

`6`

### 15.14 Execute Smoke Tests

```powershell
npx playwright test --grep @smoke
```

### 15.15 Execute Regression-Tagged Tests

```powershell
npx playwright test --grep @regression
```

### 15.16 Execute Complete Purchase E2E Workflow

```powershell
npx playwright test --grep @e2e
```

Expected executions:

`4 including setup`

This count assumes CO-006 remains the only
@e2e-tagged scenario.

### 15.17 Individual Authentication Scenario

```powershell
npx playwright test tests/auth/login.spec.ts --project=chromium --grep AUTH-001 --headed
```

### 15.18 Individual Inventory Scenario

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --grep INV-003 --headed
```

### 15.19 Individual Product Details Scenario

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --grep PD-005 --headed
```

### 15.20 Individual Shopping Cart Scenario

```powershell
npx playwright test tests/cart/cart.spec.ts --project=chromium-authenticated --grep CART-001 --headed
```

### 15.21 Individual Checkout Information Scenario

```powershell
npx playwright test tests/checkout-information/checkout-information.spec.ts --project=chromium-authenticated --grep CI-001 --headed
```

### 15.22 Individual Checkout Overview Scenario

```powershell
npx playwright test tests/checkout-overview/checkout-overview.spec.ts --project=chromium-authenticated --grep CO-006 --headed
```

### 15.23 Individual Menu Scenarios

MENU-001:

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --grep MENU-001 --headed
```

MENU-002:

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --grep MENU-002 --headed
```

MENU-003:

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --grep MENU-003 --headed
```

MENU-004:

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --grep MENU-004 --headed
```

MENU-005:

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --grep MENU-005 --headed
```

Each individual authenticated scenario is expected
to execute with one authentication setup test.

### 15.24 BUG-001 Reproduction

Chromium:

```powershell
npx playwright test tests/defects/defects.spec.ts --project=chromium --grep DEF-001 --headed
```

Cross-browser:

```powershell
npx playwright test tests/defects/defects.spec.ts --grep DEF-001
```

### 15.25 BUG-002 Reproduction

Chromium:

```powershell
npx playwright test tests/defects/defects.spec.ts --project=chromium --grep DEF-002 --headed
```

Cross-browser:

```powershell
npx playwright test tests/defects/defects.spec.ts --grep DEF-002
```

### 15.26 Open HTML Test Report

```powershell
npx playwright show-report
```

The report provides:

- Browser-specific results.
- Test execution durations.
- Structured test steps.
- Expected failure annotations.
- Assertion failure details.
- Generated customer data attachments.
- Invalid customer data attachments.
- Expected financial data attachments.
- Defect comparison attachments.
- Captured screenshot evidence.

### 15.27 Debug Menu Tests

```powershell
npx playwright test tests/menu/menu.spec.ts --project=chromium-authenticated --debug
```

### 15.28 Debug Defect Tests

```powershell
npx playwright test tests/defects/defects.spec.ts --project=chromium --debug
```

### 15.29 Execute UI Mode

```powershell
npx playwright test --ui
```

### 15.30 Application Locator Inspection

```powershell
npx playwright codegen --browser=chromium --target=playwright-test --test-id-attribute=data-test https://www.saucedemo.com
```

### 15.31 Verify Faker.js Installation

```powershell
npm ls @faker-js/faker
```

Expected installed version:

`@faker-js/faker@10.6.0`

### 15.32 Dependency Security Audit

```powershell
npm audit
```

Last directly observed successful audit:

```text
found 0 vulnerabilities
```

### 15.33 Git Verification

```powershell
git diff --check
git status
git log --oneline -5
```

Expected execution counts assume that the existing
Playwright configuration and test registration
remain unchanged.

---

## 16. Technical Issue Register

### 16.1 Resolved Technical Issues

| Issue ID | Module | Issue | Resolution | Status |
|---|---|---|---|---|
| TECH-INV-001 | Inventory | TypeScript compilation errors after incomplete file replacement | Restore complete imports, test data, and existing scenarios | Resolved |
| TECH-PD-001 | Product Details | Strict mode violation caused by six matching product name elements | Verify destination URL, page readiness, and unique locator count | Resolved |
| TECH-DEP-001 | Checkout Information | High-severity Faker.js dependency vulnerability | Upgrade to 10.6.0 and verify compatibility | Resolved at recorded audit |
| TECH-GIT-001 | Defect Documentation | Git pathspec error while staging missing screenshot evidence | Stage existing files separately and retain screenshots when available | Resolution procedure provided |

### 16.2 TECH-INV-001 - TypeScript Compilation Errors

Observed symptoms:

- Missing test and expect declarations.
- Missing product dataset references.
- Implicit any errors.
- Multiple TypeScript compilation errors.

Likely root cause:

Incomplete test file content following a code
replacement operation.

Resolution:

- Restore the complete test file.
- Restore required imports.
- Restore expected test data.
- Preserve existing scenarios.
- Execute TypeScript validation.
- Execute regression tests.

### 16.3 TECH-PD-001 - Strict Mode Violation

Observed symptoms:

- Product name locator resolved to six elements.
- Product details inspection failed.
- Inventory product names matched the locator.

Likely root cause:

The inspection accessed product details locators
before the destination page was ready.

Resolution:

- Verify product details URL.
- Verify Back to products button availability.
- Verify unique product element counts.
- Verify inventory readiness after back navigation.
- Re-execute the inspection.

Recorded inspection result after the fix:

`2 passed (4.9s)`

### 16.4 TECH-DEP-001 - Faker.js Vulnerability

Observed symptoms:

- Faker.js 9.9.0 installation succeeded.
- npm reported one high-severity vulnerability.
- npm audit identified the affected dependency.
- Suggested automated resolution required a major upgrade.

Resolution:

- Investigate npm audit output.
- Identify the affected dependency.
- Avoid unrestricted forced dependency updates.
- Upgrade Faker.js explicitly to version 10.6.0.
- Verify the security audit.
- Verify TypeScript compilation.
- Verify runtime compatibility.
- Verify synthetic data generation.
- Execute framework regression.

Recorded security result:

`found 0 vulnerabilities`

### 16.5 TECH-GIT-001 - Evidence Pathspec Error

Observed error:

```text
fatal: pathspec 'docs/bug-reports/evidence/BUG-001'
did not match any files
```

The subsequent commit reported that changes had
not been staged.

Likely cause:

The specified evidence directory did not contain
available tracked or untracked screenshot files,
or the path did not exist.

Git does not track empty directories independently.

Resolution procedure:

- Verify that the requested path exists.
- Stage Phase 7 implementation files separately.
- Commit the existing BUG-001 Markdown report separately.
- Save evidence files before staging their directory.
- Verify repository status.

Suggested verification:

```powershell
Test-Path "docs/bug-reports/BUG-001.md"
Test-Path "docs/bug-reports/evidence/BUG-001"
git status
```

The Git error is a documentation workflow issue,
not a SauceDemo application defect.

Screenshot storage and the final repository commit
state should be verified locally.

### 16.6 Shopping Cart Implementation Considerations

- Inventory and product details pages use different button IDs.
- Inventory and cart Remove buttons use product-specific IDs.
- Product details uses generic add-to-cart and remove IDs.
- Empty cart state is represented by an absent badge.
- Exact product name matching reduces locator ambiguity.
- Existing Product Details tests retain compatibility with
  the ShoppingCart component.

### 16.7 Checkout Information Considerations

- Required-field validation differs from format validation.
- Negative data must preserve unrelated valid fields.
- Invalid data must not mutate the original valid data.
- Postal codes are represented as strings.
- Random generation does not guarantee uniqueness.
- Error recovery requires successful subsequent submission.
- Checkout cancellation requires cart preservation.

### 16.8 Checkout Overview Considerations

- Expected prices come from the static JSON dataset.
- Expected totals are calculated independently.
- Integer cents reduce floating-point precision issues.
- Tax is rounded before expected display formatting.
- Checkout cancellation destinations differ by page.
- Overview cancellation preserves cart products.
- Successful purchase clears the cart.
- Confirmation image loading uses expect.poll().
- Back Home restores inventory availability.
- Empty cart validation uses badge absence and item count.

### 16.9 Menu and Defect Detection Considerations

- Existing Menu interfaces are preserved for earlier tests.
- The About test validates href without external navigation.
- Cart reset validates actual empty cart contents.
- Immediate reset button states are collected separately.
- Authorization is tested after successful logout.
- Defect tests use a fresh isolated account login.
- Known failure annotations do not replace correct assertions.
- Expected failure signatures are checked before annotation.
- Defect reproduction is distinguished from automation errors.
- Expected failures are distinguished from normal passes.

### 16.10 Preventive Measures

- Verify application locators before implementation.
- Verify destination URLs before page-specific assertions.
- Use scoped and unique locators.
- Avoid arbitrary hardcoded waits.
- Preserve existing scenarios during refactoring.
- Validate TypeScript compilation.
- Execute complete cross-browser regression.
- Retain screenshots, traces, videos, and report attachments.
- Centralize expected application data.
- Establish independent test preconditions.
- Avoid scenario execution dependencies.
- Preserve original synthetic data during negative testing.
- Use independent financial expectations.
- Verify post-action application state.
- Maintain the dependency lockfile.
- Review security audit findings.
- Verify compatibility after major dependency upgrades.
- Verify filesystem paths before staging files.
- Retain evidence before overwriting generated reports.

Technical framework issues and application defects
are tracked as separate categories.

---

## 17. Reporting and Evidence Management

### 17.1 Current Reporting Features

| Feature | Status |
|---|---|
| Playwright HTML Report | Implemented |
| Structured Test Steps | Implemented |
| Browser-Specific Results | Implemented |
| Execution Durations | Implemented |
| Assertion Failure Details | Implemented |
| Expected Failure Annotations | Implemented |
| Failure Screenshots | Configured |
| Failure Videos | Configured |
| Failure Traces | Configured |
| Generated Customer Data Attachments | Implemented |
| Invalid Customer Data Attachments | Implemented |
| Expected Financial Data Attachments | Implemented |
| Defect Environment Attachments | Implemented |
| Defect Comparison Attachments | Implemented |
| Explicit Defect Screenshots | Implemented |
| Allure Reporting | Planned |

Automatic failure artifact availability depends on
the existing Playwright configuration and execution
outcome.

### 17.2 Evidence Retention Policy

Retain relevant evidence for:

- Confirmed application defects.
- Unexpected automation failures.
- Final regression execution.
- Dependency security verification.
- CI execution history.
- Framework architecture demonstrations.

Generated test reports may be overwritten by
subsequent executions.

Important evidence should be copied or exported
before rerunning tests.

### 17.3 Proposed Repository Evidence Structure

```text
docs/
|-- bug-reports/
    |-- BUG-001.md
    |-- BUG-002.md
    |-- evidence/
        |-- BUG-001/
        |-- BUG-002/
```

Evidence directories should contain actual screenshot
or comparison files before being staged with Git.

Their existence and committed contents are not
claimed by this document.

### 17.4 Security Considerations

- Do not commit generated authentication storage state.
- Do not commit real credentials or access tokens.
- Use synthetic customer information.
- Review report attachments before publishing.
- Retain package-lock.json for reproducible installation.
- Keep generated artifacts separate from permanent source.
- Review dependency vulnerability findings periodically.

---

## 18. Framework Implementation Status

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
| Authentication Storage State | Implemented |
| Cross-Browser Execution | Implemented |
| Parallel Execution | Implemented |
| Smoke and Regression Tags | Implemented |
| Negative Test Tag | Implemented for selected scenarios |
| E2E Test Tag | Implemented |
| Defect Test Tag | Implemented |
| Reusable Assertion Helpers | Implemented |
| Dynamic Product Locators | Implemented |
| Product Image Integrity Validation | Implemented |
| Shopping Cart Automation | Implemented |
| Cart State Transition Testing | Implemented |
| Cart Persistence Testing | Implemented |
| Checkout Information Automation | Implemented |
| Required-Field Validation | Implemented |
| Error Recovery Testing | Implemented |
| Checkout Cancellation Testing | Implemented |
| Checkout Overview Automation | Implemented |
| Checkout Complete Page Object | Implemented |
| Reusable Price Calculator | Implemented |
| Integer-Based Financial Calculations | Implemented |
| Subtotal Validation | Implemented |
| Tax Validation | Implemented |
| Final Order Total Validation | Implemented |
| Payment and Shipping Validation | Implemented |
| Order Confirmation Validation | Implemented |
| Confirmation Image Validation | Implemented |
| Complete Authenticated Purchase Workflow | Implemented |
| Post-Purchase Cart Reset | Implemented |
| Back Home Navigation | Implemented |
| Menu and Navigation Testing | Implemented |
| Reset App State Validation | Implemented |
| Authorization After Logout | Implemented |
| Dedicated Problem User Testing | Implemented |
| Conditional Expected Failure Handling | Implemented |
| Expected vs Actual Defect Evidence | Implemented |
| Professional Application Bug Reports | Prepared |
| Generated Customer Data Attachments | Implemented |
| Expected Order Summary Attachments | Implemented |
| Dependency Version Pinning | Implemented for Faker.js |
| Dependency Security Audit | Performed |
| Playwright HTML Reporting | Implemented |
| Failure Screenshots | Configured |
| Failure Videos | Configured |
| Failure Traces | Configured |
| Git Version Control | Implemented |
| Test Coverage Documentation | Implemented |
| Requirement Traceability Matrix | Implemented |
| Global Framework Optimization | Planned |
| Allure Reporting | Planned |
| GitHub Actions CI/CD Customization | Planned |
| GitHub Pages Report Publishing | Planned |
| Docker Integration | Planned |
| Final Regression and Security Verification | Planned |
| Final Professional README | Planned |
| GitHub Portfolio Preparation | Planned |

---

## 19. Project Milestones

### 19.1 Completed Functional Modules

| Phase | Module | Completed Scenarios | Status |
|---|---|---:|---|
| Phase 1 | Authentication | 8/8 | Completed |
| Phase 2 | Inventory and Sorting | 7/7 | Completed |
| Phase 3 | Product Details | 5/5 | Completed |
| Phase 4 | Shopping Cart | 6/6 | Completed |
| Phase 5 | Checkout Information | 6/6 | Completed |
| Phase 6 | Checkout Overview and Completion | 6/6 | Completed |
| Phase 7 | Menu, Navigation and Defect Detection | 7/7 | Completed |
| **Total** | **Seven Modules** | **45/45** | **Completed** |

### 19.2 Phase 7 Achievements

- Extended the reusable Menu component.
- Preserved previous authentication compatibility.
- Implemented five menu and navigation scenarios.
- Implemented two dedicated defect detection scenarios.
- Verified menu opening and closing.
- Verified All Items navigation.
- Verified the About link destination.
- Verified shopping cart reset behavior.
- Verified protected inventory access after logout.
- Separated standard and defective user authentication.
- Implemented conditional expected failure handling.
- Preserved correct business assertions.
- Detected two unique application defects.
- Confirmed defect reproduction across three browsers.
- Captured expected versus actual evidence.
- Prepared professional defect reports.
- Preserved all previous 38 scenarios.
- Completed all 45 planned business scenarios.
- Executed the complete 136-test regression.
- Recorded zero unexpected failures.
- Updated test coverage and requirement traceability.

### 19.3 Learning Documentation

| Handbook | Status |
|---|---|
| Phase 1 - Authentication | Completed |
| Phase 2 - Inventory and Sorting | Completed |
| Phase 3 - Product Details | Completed |
| Phase 4 - Shopping Cart | Completed |
| Phase 5 - Checkout Information | Completed |
| Phase 6 - Checkout Overview and Completion | Completed |
| Phase 7 - Menu, Navigation and Defect Detection | Pending |

### 19.4 Remaining Framework Roadmap

| Phase | Milestone | Status |
|---|---|---|
| Phase 8 | Global Framework Refactoring and Optimization | Planned |
| Phase 9 | Allure Reporting Integration | Planned |
| Phase 10 | GitHub Actions CI/CD | Planned |
| Phase 11 | GitHub Pages Report Publishing | Planned |
| Phase 12 | Docker Integration | Planned |
| Phase 13 | Final Regression and Professional Documentation | Planned |
| Phase 14 | GitHub Portfolio Preparation | Planned |

### 19.5 Next Milestone - Global Framework Refactoring

Planned improvement areas:

- Review the complete existing repository.
- Identify duplicated assertion helpers.
- Centralize shared product data access.
- Consolidate reusable cart state assertions.
- Consolidate reusable inventory assertions.
- Consolidate shared checkout preparation where appropriate.
- Review Page Object responsibility boundaries.
- Review fixture architecture.
- Review TypeScript type reuse.
- Review expected failure handling.
- Review locator consistency.
- Review test tagging consistency.
- Review test reporting attachments.
- Review test isolation.
- Review unnecessary duplicated setup logic.
- Preserve all existing 45 business scenarios.
- Preserve both known-defect detection scenarios.
- Re-execute the complete cross-browser regression.

Refactoring must improve maintainability without
reducing existing test coverage or accepting
incorrect application behavior.

### 19.6 Functional Completion Versus Framework Completion

All planned functional automation scenarios are
implemented.

The project is not yet considered fully portfolio-ready
until the remaining framework engineering milestones,
reporting integrations, CI/CD, Docker support, and
final documentation are completed.

---

## 20. Final Functional Automation Summary

| Metric | Final Result |
|---|---:|
| Completed Functional Modules | 7/7 |
| Planned Business Scenarios | 45 |
| Automated Business Scenarios | 45 |
| Standard Functional Scenarios | 43 |
| Dedicated Defect Scenarios | 2 |
| Remaining Planned Functional Scenarios | 0 |
| Planned Scenario Automation Coverage | 100% |
| Page Objects | 7 |
| Reusable Components | 2 |
| Custom Fixtures | 10 |
| Test Data Files | 3 |
| Financial Utility Modules | 1 |
| Business Test Suite Files | 8 |
| Authentication Setup Files | 1 |
| Browser Engines | 3 |
| Parallel Workers | 6 |
| Standard Business Passed Executions | 129 |
| Authentication Setup Passed Executions | 1 |
| Expected Defect Failure Executions | 6 |
| Total Successful Playwright Outcomes | 136 |
| Total Executions | 136 |
| Unexpected Failures | 0 |
| Unique Confirmed Application Defects | 2 |
| High Severity Application Defects | 1 |
| Medium Severity Application Defects | 1 |
| Recorded Regression Duration | 2.6 minutes |
| Last Directly Observed Dependency Vulnerabilities | 0 |

### 20.1 Final Test Outcome Statement

All 45 planned business scenarios have been automated
and executed across Chromium, Firefox, and WebKit.

The final functional regression completed 136 test
executions using six parallel workers in 2.6 minutes.

The result included 130 normal passes, including the
authentication setup, and six expected defect failures.

No unexpected failures were reported.

Two unique application defects were confirmed and
documented through dedicated automated defect tests.

The successful regression result demonstrates that
the automation framework produced its expected
outcomes for the defined project scope.

It does not establish that SauceDemo is defect-free.

---

**Document Status:** Functional Scope Completed

**Overall Framework Status:** In Progress

**Latest Completed Functional Phase:** Phase 7 - Menu, Navigation and Defect Detection

**Completed Functional Modules:** 7 out of 7

**Automated Business Scenarios:** 45 out of 45

**Planned Scenario Automation Coverage:** 100%

**Successful Playwright Outcomes:** 136 out of 136

**Normal Passed Executions Including Setup:** 130

**Expected Defect Failure Executions:** 6

**Unexpected Failures:** 0

**Confirmed Unique Application Defects:** 2

**Defect Resolution Status:** Open

**Next Milestone:** Phase 8 - Global Framework Refactoring and Optimization

**Maintenance Policy:** Update this document after every major framework enhancement, architecture change, or final regression execution.

---

## 21. Phase 8 - Global Framework Refactoring and Optimization

### 21.1 Objective

Improve framework maintainability, reusability, type safety and separation of responsibilities while preserving the existing functional scope.

### 21.2 Implemented Improvements

| Improvement | Status |
|---|---|
| Centralized product data | Completed |
| Shared Product type | Completed |
| Reusable product lookup | Completed |
| Shared cart assertions | Completed |
| Shared inventory assertions | Completed |
| Shared checkout assertions | Completed |
| Reusable cart workflows | Completed |
| Reusable checkout workflows | Completed |
| Improved dependency injection | Completed |
| Centralized currency formatting | Completed |
| Negative test tag consistency | Improved |
| Known-defect signature optimization | Completed |
| NPM execution scripts | Completed |
| Starter test cleanup | Completed |
| Architecture documentation | Completed |
| CART-005 timeout resolution | Verified |

### 21.3 New Framework Modules

| File | Responsibility |
|---|---|
| test-data/productData.ts | Shared product data and type |
| assertions/cartAssertions.ts | Cart validation |
| assertions/inventoryAssertions.ts | Inventory validation |
| assertions/checkoutAssertions.ts | Checkout validation |
| workflows/cartWorkflow.ts | Reusable cart preparation |
| workflows/checkoutWorkflow.ts | Reusable checkout preparation |
| docs/framework-architecture.md | Architecture documentation |

### 21.4 Preserved Functional Scope

| Module | Before | After |
|---|---:|---:|
| Authentication | 8 | 8 |
| Inventory and Sorting | 7 | 7 |
| Product Details | 5 | 5 |
| Shopping Cart | 6 | 6 |
| Checkout Information | 6 | 6 |
| Checkout Overview and Completion | 6 | 6 |
| Menu and Navigation | 5 | 5 |
| Defect Detection | 2 | 2 |
| Total | 45 | 45 |

No new functional scenario was added.

### 21.5 Initial Regression Failure

| Field | Details |
|---|---|
| Technical Issue | TECH-PERF-001 |
| Test ID | CART-005 |
| Browser | Firefox |
| Error | Test timeout of 30000ms exceeded |
| Successful Outcomes | 135 |
| Unexpected Failures | 1 |
| Duration | 3.3 minutes |

The reviewed trace showed the overall timeout being reached during repeated cart validations. No explicit assertion mismatch was identified in the reviewed trace. Resource contention is a possible contributing factor, not a proven root cause.

### 21.6 Resolution

A scenario-specific timeout was added to CART-005.

```typescript
test.setTimeout(60_000);
```

The global timeout remains unchanged. No fixed delay or additional retry was introduced as part of this timeout fix.

### 21.7 Final Regression Result

Execution date: December 2, 2026.

Command: `npm test`

Actual terminal output:

```text
Running 136 tests using 6 workers
  136 passed (2.8m)
```

### 21.8 Final Execution Summary

| Metric | Result |
|---|---:|
| Planned Business Scenarios | 45 |
| Automated Business Scenarios | 45 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Successful Playwright Outcomes | 136 |
| Unexpected Failures | 0 |
| Confirmed Unique Application Defects | 2 |
| Parallel Workers | 6 |
| Duration | 2.8 minutes |
| Planned Scenario Coverage | 100% |

The terminal output confirms successful aggregate Playwright outcomes. Expected defect failures remain distinct from normal application passes; the normal/expected split follows the configured test strategy.

### 21.9 Verification Results

| Verification | Result |
|---|---|
| npm run typecheck | No reported compilation errors |
| npm run test:list | 136 tests in 9 files |
| npm test | 136 successful outcomes |
| CART-005 retest | Passed in full regression |
| npm run audit:deps | 0 vulnerabilities reported |

### 21.10 Execution Comparison

| Milestone | Successful Outcomes | Unexpected Failures | Duration |
|---|---:|---:|---|
| Phase 7 | 136 | 0 | 2.6m |
| Phase 8 initial regression | 135 | 1 | 3.3m |
| Phase 8 final regression | 136 | 0 | 2.8m |

These execution durations are observational and do not establish a controlled performance benchmark.

### 21.11 Technical Issue Register Update

| Issue ID | Issue | Resolution | Status |
|---|---|---|---|
| TECH-PERF-001 | CART-005 execution timeout | Scenario-specific 60-second timeout | Verified in latest Phase 8 regression |

This is an automation execution issue, not an additional application defect.

### 21.12 Confirmed Application Defects

| Bug ID | Test ID | Status |
|---|---|---|
| BUG-001 | DEF-001 | Open |
| BUG-002 | DEF-002 | Open |

The confirmed unique application defect count remains two.

### 21.13 Verification Limitations

- Individual Phase 8 defect attachments were not independently reviewed again.
- Scenario discovery does not independently establish assertion-by-assertion equivalence.
- One successful regression does not guarantee long-term execution stability.
- The dependency audit result reflects the time of execution.
- Git commit, push and tag status require separate verification; the project owner confirmed the v1.1.0 release.

### 21.14 Current Architecture Reference

[Framework Architecture](framework-architecture.md)

The earlier sections remain a historical record of the completed Phase 7 functional coverage.

**Phase 8 release:** v1.1.0 (user-confirmed).

---

## 22. Phase 9 - Allure Reporting Integration

### 22.1 Objective

Improve reporting visibility, business traceability, execution analysis and known-defect reporting without changing the planned functional test scope.

### 22.2 Implemented Reporting Features

| Feature | Status |
|---|---|
| Allure Report 3 | Implemented |
| Playwright HTML report | Preserved |
| JSON execution report | Implemented |
| Automatic reporting fixture | Implemented |
| Business feature grouping | Implemented |
| Test severity mapping | Implemented |
| Browser project labels | Implemented |
| Known defect links | Implemented |
| Existing evidence attachments | Preserved |
| History configuration | Implemented |
| Report cleanup utility | Implemented |
| Outcome verification utility | Implemented |
| Generated artifact exclusions | Implemented |

### 22.3 Preserved Functional Scope

| Module | Scenarios |
|---|---:|
| Authentication | 8 |
| Inventory and Sorting | 7 |
| Product Details | 5 |
| Shopping Cart | 6 |
| Checkout Information | 6 |
| Checkout Overview and Completion | 6 |
| Menu and Navigation | 5 |
| Defect Detection | 2 |
| Total | 45 |

No additional business scenario was introduced as part of the reporting implementation.

### 22.4 Full Regression Acceptance Criteria

| Metric | Required Baseline |
|---|---:|
| Business scenarios | 45 |
| Total executions | 136 |
| Normal passes including setup | 130 |
| Expected defect failures | 6 |
| Unexpected outcomes | 0 |
| Allure result files | 136 |
| Results with required metadata | 136 |
| Known defect results | 6 |
| Confirmed application defects | 2 |

These values represent configured acceptance criteria and the previously established framework baseline.

### 22.5 Known Defect Traceability

| Bug ID | Test ID | Status |
|---|---|---|
| BUG-001 | DEF-001 | Open |
| BUG-002 | DEF-002 | Open |

Both defect scenarios retain their existing expected-failure strategy. Allure reporting adds defect identifiers, descriptions and documentation links.

### 22.6 Technical Issue Register

| Issue ID | Issue | Resolution | Status |
|---|---|---|---|
| TECH-REP-001 | TS2367 enum comparison | Simplified severity resolution | User-confirmed resolved |

The issue was related to reporting implementation rather than SauceDemo application behavior.

### 22.7 Verification Status

The project owner confirmed successful local reporting verification and manual report inspection. Individual Phase 9 execution records and dashboard screenshots were not independently reviewed. Exact Phase 9 execution duration and audit counts are not recorded without supporting output.

### 22.8 Documentation Reference

[Reporting Architecture](reporting.md)

**Phase 9 release:** v1.2.0 (user-confirmed).

---

## 23. Phase 10 - GitHub Actions CI/CD Integration

### 23.1 Implemented Features

| Feature | Status |
|---|---|
| Professional GitHub Actions workflow | Implemented |
| Automatic push trigger | Observed |
| Pull request trigger | Configured |
| Manual workflow trigger | Observed |
| Node.js dependency caching | Implemented |
| TypeScript compilation gate | Implemented |
| Cross-browser regression | Configured |
| Retry-aware CI verification | Implemented |
| Flaky test detection | Implemented |
| Allure report generation | Configured |
| Report artifact upload | Configured |
| Execution summary | Implemented |
| CI status badge | Implemented |
| Concurrency management | Implemented |

### 23.2 Regression Acceptance Baseline

| Metric | Required Result |
|---|---:|
| Automated Business Scenarios | 45 |
| Browser Engines | 3 |
| Total Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Confirmed Application Defects | 2 |
| Planned Scenario Coverage | 100% |

No additional business scenario was introduced. The values above are acceptance criteria, not independently measured Phase 10 results.

### 23.3 Technical Issue Register

| Issue ID | Issue | Resolution |
|---|---|---|
| TECH-CI-001 | Workflow concurrency cancellation | Independent workflow execution |

Workflow run #4, commit 93fd62b, attempt #2, was observed as cancelled after 5m 14s. GitHub reported a higher-priority waiting request in the same concurrency group. No artifact was shown for that attempt. The cancellation was an infrastructure event rather than an established application defect.

### 23.4 Verification Status

The project owner confirmed completion of the remote CI verification checklist. The successful run's exact attempt, measured duration, outcome statistics and individual artifact contents were not independently reviewed. The initial cancellation and earlier successful workflow runs were visible in supplied screenshots.

### 23.5 Documentation Reference

[CI/CD Architecture](ci-cd.md)

---

**Latest Milestone:** Phase 10

**Remote Verification:** User-confirmed

**Planned Business Scenarios:** 45

**Confirmed Application Defects:** 2

**Target Release:** v1.3.0

**Next Milestone:** Phase 11 - GitHub Pages Report Publishing

---

## 24. Phase 11 - GitHub Pages Report Publishing

### 24.1 Implemented Features

| Feature | Status |
|---|---|
| Separate public Allure configuration | Implemented |
| Allowlisted public result generation | Verified |
| Private debugging artifact preservation | Configured |
| Public report preview | Verified |
| Persistent private and public history | Verified across runs |
| GitHub Pages deployment | Verified |
| Publication approval variable | Enabled for run #10 |
| Live report rendering | Observed |

### 24.2 Measured Remote Regression Results

| Metric | Run #9, attempt #3 | Run #10 |
|---|---:|---:|
| Business scenarios | 45 | 45 |
| Configured executions | 136 | 136 |
| Total execution attempts | 136 | 136 |
| Normal passes including setup | 130 | 130 |
| Expected defect failures | 6 | 6 |
| Unexpected outcomes | 0 | 0 |
| Retried tests | 0 | 0 |
| Flaky tests | 0 | 0 |
| Total workflow duration | 6m 45s | 8m 21s |
| Artifacts | 7 | 8 |

Both runs used implementation commit `661b2c8` and passed the CI quality gate. Run #9 showed 136 Allure identities with complete metadata. Run #10 successfully deployed the public report. No business scenario was added or removed by Phase 11.

### 24.3 History Restoration

| History | Run #9 | Run #10 |
|---|---:|---:|
| Private | 1 | 2 |
| Public | 1 | 2 |

The run #10 summary confirmed successful restoration of the previous history artifact. Requested retention is 90 days; continuity depends on artifact availability. Failed runs do not necessarily enter the persistent history.

### 24.4 Expected Defect Reporting

BUG-001 and BUG-002 remain visible as six failed executions across three browser engines. These are intentional expected failures in Playwright, not normal application passes. Allure displays a red Report failed banner even though the separate CI quality gate passes. Its displayed 100% indicator must not be interpreted as the proportion of normal application passes.

### 24.5 Public Reporting Security

Public results are reconstructed from approved scenario metadata, final status and timing. Raw credentials, customer inputs, error stacks and execution attachments are not copied by the builder. Complete debugging evidence remains in restricted workflow artifacts while the repository is private. Public reports still disclose approved scenario, defect, execution and selected build information. Preview review is scoped, not an absolute guarantee.

### 24.6 Verification Evidence

- Local TypeScript compilation and CI verification completed successfully.
- Local public report generation produced 136 result files and one initial history entry.
- Remote run #9: https://github.com/Shaddy007/saucedemo-playwright-automation/actions/runs/47210656802
- Run #10: successful manual execution and Pages deployment, confirmed by screenshots.
- Live report: https://shaddy007.github.io/saucedemo-playwright-automation/
- Live rendering observed; unauthenticated access not independently verified.

### 24.7 Documentation Reference

[GitHub Pages Reporting Architecture](pages-reporting.md)

---

**Latest Milestone:** Phase 11

**Implementation and Remote Deployment:** Verified

**Planned Business Scenarios:** 45

**Confirmed Application Defects:** 2

**Target Release:** v1.4.0

**Next Milestone:** Phase 12 - Docker Integration

---

## 25. Phase 12 - Docker Integration

### 25.1 Implementation Scope

| Feature | Status |
|---|---|
| Official version-matched Playwright Docker image | Verified |
| Lockfile-based build and package consistency check | Verified |
| Allowlisted build context | Implemented |
| Non-root runtime user | Configured |
| Containerized cross-browser regression | Verified |
| Existing CI quality gate inside the container | Verified |
| Private and sanitized public reporting | Verified |
| Host artifact export and container cleanup | Verified |
| GitHub Actions migration to Docker | Not in scope |

No functional scenario was added, removed or replaced. All 45 business scenarios remain configured for Chromium, Firefox and WebKit, with one authentication setup execution. The existing GitHub Actions workflow is unchanged.

### 25.2 Measured Docker Execution Results

Execution date: December 4, 2026 (Bangladesh time).

Execution identifier: `2026-12-03T23-45-25-982Z-6392` (UTC).

| Metric | Expected | Actual |
|---|---:|---:|
| Unique business scenarios | 45 | 45 |
| Browser engines | 3 | 3 |
| Configured executions | 136 | 136 |
| Total execution attempts | 136 | 136 |
| Normal passes including setup | 130 | 130 |
| Expected defect failures | 6 | 6 |
| Unexpected or unclassified outcomes | 0 | 0 |
| Retried tests | 0 | 0 |
| Flaky tests | 0 | 0 |
| Raw Allure result files | 136 | 136 |
| Unique Allure execution identities | 136 | 136 |
| Results with complete metadata | 136 | 136 |
| Global Playwright errors | 0 | 0 |
| Container exit code | 0 | 0 |

The regression ran for 5.2 minutes with one worker in CI mode. TypeScript validation and test discovery (136 tests in 9 files) passed. The existing CI quality gate passed all acceptance checks. Playwright reported `136 passed`, which includes six correctly classified expected failures. The normal pass proportion was 130/136 (95.59%), including setup; expected defect failures are not normal application passes.

### 25.3 Browser and Defect Traceability

| Scenario | Bug | Chromium | Firefox | WebKit |
|---|---|---|---|---|
| DEF-001 | BUG-001 | Expected failure | Expected failure | Expected failure |
| DEF-002 | BUG-002 | Expected failure | Expected failure | Expected failure |

Both known application defects remained reproducible in the Linux container. No additional unexpected outcome was reported during this run.

### 25.4 Environment and Build Evidence

| Component | Actual |
|---|---|
| Docker | 29.9.3, build 5457199 |
| Base image | `mcr.microsoft.com/playwright:v1.65.1-noble` |
| Local image | `saucedemo-playwright-automation:local` |
| Playwright | 1.65.1 |
| Container Node.js | v26.13.1 |
| Container npm | 11.20.0 |
| Platform | Linux x64 |
| CI | true |
| Initial build | 205.6 seconds |
| Cached build | 3.2 seconds |

The image build, dependency installation and package version checks completed successfully. Container runtime versions differ from the host and existing remote CI runtime.

### 25.5 Reporting and Evidence

| Evidence | Result |
|---|---|
| Private Allure generation | Passed |
| Public result files | 136 |
| Public report normal passes | 130 |
| Public report expected defect failures | 6 |
| Public history entries | 1 |
| Public Pages files prepared | 2 |
| Raw attachments copied by public builder | 0 |
| Raw credentials copied by public builder | 0 |
| Artifact export | Passed |
| Completed container removal | Confirmed by log |

The public report builder counters are not an exhaustive security audit. Docker reports remain local and do not deploy to GitHub Pages. Docker history is separate from the remote persistent history. Exported evidence is stored under `test-results/docker-evidence/`; archive important evidence before subsequent host test runs clean the output directory. Host-side report inspection was confirmed by the project owner, but report screenshots were not independently inspected.

### 25.6 Technical Incident

TECH-DOCKER-001: Docker CLI was available, but the Docker Desktop Linux Engine named pipe was initially unavailable. Starting Docker Desktop was followed by a successful `docker info --format '{{.OSType}}'` result of `linux`, successful image builds and container execution. The precise startup cause was not independently diagnosed. No functional test modification was required.

### 25.7 Verification Commands

```powershell
npm run docker:build
npm run docker:test
```

Final verified terminal outcome:

```text
Container exit code: 0
Artifact export: PASSED
Docker regression: PASSED
```

### 25.8 Documentation and Release Status

See [Docker Integration](docker.md) for architecture, execution, evidence, limitations and troubleshooting. Local implementation verification is complete. Remote CI verification after the documentation commit and the Phase 12 release tag are pending.

---

**Latest Milestone:** Phase 12

**Local Container Verification:** PASSED

**Planned Business Scenarios:** 45

**Confirmed Application Defects:** 2

**Target Release:** v1.5.0

**Next Milestone:** Phase 13 - Final Regression and Professional Documentation

<!-- FINAL-MILESTONE-13-14 -->

## 26. Phase 13 - Final Native Regression

Run start (UTC): 2026-12-04T02:24:32.929Z

| Metric | Observed result |
|---|---:|
| Business scenarios | 45 |
| Browser engines | 3 |
| Configured executions | 136 |
| Execution attempts | 136 |
| Normal passes including setup | 130 |
| Expected defect failures | 6 |
| Unexpected outcomes | 0 |
| Retried executions | 0 |
| Flaky executions | 0 |
| Skipped executions | 0 |
| Global Playwright errors | 0 |
| Duration (seconds) | 197.2 |

See [Test Plan](test-plan.md), [RTM](requirements-traceability-matrix.md), [Execution Summary](test-execution-summary.md) and [Defect Summary](defect-summary.md).

### 26.1 TECH-PERF-002 - CART-006 Stability
Six-worker WebKit stability improved from 4/10 to 8/10 to 10/10 scenario outcomes (setup excluded). The final 136-execution native regression and CI/Allure checks passed. Targeted 60-second scenario budget and five 15-second UI readiness assertions preserve all prior checks. See [Technical Incident](TECH-PERF-002.md). The underlying system-level cause remains unconfirmed.

## 27. Phase 14 - Portfolio Publication

Public repository and report access confirmed by repository owner. Target version v2.0.0. See [Publication Controls](portfolio-publication.md).
