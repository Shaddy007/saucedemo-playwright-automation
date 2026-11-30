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
| Current Phase | Phase 3 - Product Details |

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
| Shopping Cart | 6 | 0 | 6 | 0% | Planned |
| Checkout Information | 6 | 0 | 6 | 0% | Planned |
| Checkout Overview and Completion | 6 | 0 | 6 | 0% | Planned |
| Menu, Navigation and Defect Detection | 7 | 0 | 7 | 0% | Planned |
| **Total** | **45** | **20** | **25** | **44.44%** | **In Progress** |

### Coverage Calculation

- Total planned business scenarios: 45
- Total automated business scenarios: 20
- Remaining business scenarios: 25
- Overall planned scenario automation coverage: 44.44%
- Completed functional modules: 3 out of 7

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

### 5.17 Scope Limitations

- Name and image navigation tests use one representative product.
- Invalid product ID handling is not covered.
- Direct product URL access is not independently tested.
- Product sorting state persistence after back navigation is not covered.
- Product image pixel-level comparison is not covered.
- Product description content is based on an observed catalog baseline.
- Multi-product cart management is not covered in this module.
- Shopping cart page contents and product quantities are not
  independently validated.
- Checkout and order completion are outside this module.
- Cart persistence across browser sessions is not covered.
- Special-user defect detection remains planned.

---

## 6. Consolidated Execution Summary

### 6.1 Module Execution Results

| Module | Business Scenarios | Chromium | Firefox | WebKit | Total Executions |
|---|---:|---:|---:|---:|---:|
| Authentication | 8 | 8 | 8 | 8 | 24 |
| Inventory and Sorting | 7 | 7 | 7 | 7 | 21 |
| Product Details | 5 | 5 | 5 | 5 | 15 |
| **Total** | **20** | **20** | **20** | **20** | **60** |

### 6.2 Overall Regression Results

| Metric | Result |
|---|---:|
| Total Planned Business Scenarios | 45 |
| Total Automated Business Scenarios | 20 |
| Remaining Business Scenarios | 25 |
| Overall Automation Coverage | 44.44% |
| Browser Engines | 3 |
| Business Test Executions | 60 |
| Authentication Setup Executions | 1 |
| Total Reported Executions | 61 |
| Reported Passed Executions | 61 |
| Reported Failed Executions | 0 |
| Reported Pass Rate | 100% |

### 6.3 Execution Count Explanation

- Authentication: 8 scenarios x 3 browsers = 24 executions.
- Inventory and Sorting: 7 scenarios x 3 browsers = 21 executions.
- Product Details: 5 scenarios x 3 browsers = 15 executions.
- Authentication setup: 1 execution.
- Total: 24 + 21 + 15 + 1 = 61 executions.

Authentication setup is a framework prerequisite and is not
counted as a business test scenario.

The execution results are based on local implementation and
regression completion confirmations. Archived HTML reports,
terminal logs, and CI artifacts should be retained as detailed
execution evidence.

---

## 7. Test Execution Strategy

### 7.1 Browser Coverage

| Browser Engine | Authentication | Inventory | Product Details |
|---|---|---|---|
| Chromium | Covered | Covered | Covered |
| Firefox | Covered | Covered | Covered |
| WebKit | Covered | Covered | Covered |

### 7.2 Playwright Project Configuration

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

### 7.3 Test Classification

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
| Full Purchase E2E Workflow | Planned |
| Dedicated Defect Detection | Planned |
| API Testing | Outside current scope |
| Performance Testing | Outside current scope |
| Security Testing | Outside current scope |

---

## 8. Framework Structure and Components

### 8.1 Page Objects

| File | Responsibility | Status |
|---|---|---|
| pages/LoginPage.ts | Authentication page locators and actions | Implemented |
| pages/InventoryPage.ts | Inventory, sorting, and product navigation | Implemented |
| pages/ProductDetailsPage.ts | Product details, navigation, and cart controls | Implemented |

### 8.2 Reusable Components

| File | Responsibility | Status |
|---|---|---|
| components/Menu.ts | Reusable application menu interactions | Implemented |
| Shopping Cart Component | Reusable cart link and badge interactions | Planned |

### 8.3 Test Data

| File | Responsibility | Status |
|---|---|---|
| test-data/users.json | Authentication test data | Implemented |
| test-data/products.json | Centralized product catalog and details data | Implemented |
| Dynamic Checkout Data | Faker.js-generated customer information | Planned |

### 8.4 Custom Fixtures

| Fixture | Responsibility | Status |
|---|---|---|
| loginPage | Provide LoginPage instance | Implemented |
| menu | Provide Menu component instance | Implemented |
| inventoryPage | Provide InventoryPage instance | Implemented |
| productDetailsPage | Provide ProductDetailsPage instance | Implemented |

Custom fixture definitions:

`fixtures/testFixtures.ts`

### 8.5 Current Test Suites

| Test File | Scenarios |
|---|---:|
| Authentication test suite | 8 |
| tests/inventory/inventory.spec.ts | 7 |
| tests/product-details/product-details.spec.ts | 5 |
| tests/setup/auth.setup.ts | Authentication prerequisite |

Temporary inspection scripts are excluded from permanent
regression coverage.

---

## 9. Test Execution Commands

Execute the following commands from the project root.

### 9.1 TypeScript Validation

```powershell
npx tsc --noEmit
```

### 9.2 Complete Test Discovery

```powershell
npx playwright test --list
```

Expected discovery result:

61 tests across four test files, including authentication setup.

### 9.3 Complete Regression Suite

```powershell
npx playwright test
```

### 9.4 Authentication Tests

```powershell
npx playwright test tests/auth --project=chromium --project=firefox --project=webkit
```

Expected business test executions: 24.

### 9.5 Inventory Tests

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 22, including authentication setup.

### 9.6 Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Expected executions: 16, including authentication setup.

### 9.7 Execute Individual Product Details Scenario

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --grep PD-005 --headed
```

Expected executions: 2, including authentication setup.

### 9.8 Execute Smoke Tests

```powershell
npx playwright test --grep @smoke
```

### 9.9 Execute Regression Tests

```powershell
npx playwright test --grep @regression
```

### 9.10 Open HTML Test Report

```powershell
npx playwright show-report
```

### 9.11 Debug Product Details Tests

```powershell
npx playwright test tests/product-details/product-details.spec.ts --project=chromium-authenticated --debug
```

### 9.12 Application Locator Inspection

```powershell
npx playwright codegen --browser=chromium --target=playwright-test --test-id-attribute=data-test https://www.saucedemo.com
```

Expected execution counts assume the current project
configuration and test registration remain unchanged.

---

## 10. Defect Tracking and Technical Issues

### 10.1 Application Defects

No confirmed application defect has been recorded within
the completed standard-user scenario scope.

Dedicated defect detection using special SauceDemo user
accounts remains planned.

Successful execution of the current scenarios does not
establish that the entire application is defect-free.

### 10.2 Resolved Automation Issues

| Issue ID | Module | Issue | Resolution | Status |
|---|---|---|---|---|
| TECH-INV-001 | Inventory | TypeScript compilation errors caused by incomplete test file content | Restore complete imports, test data and existing test scenarios | Resolved |
| TECH-PD-001 | Product Details | Strict mode violation caused by multiple matching product name elements during inspection | Add URL, page availability and unique element count assertions before accessing product details | Resolved |

### 10.3 Preventive Measures

- Verify application locators before implementation.
- Verify destination URLs before accessing page-specific elements.
- Use scoped and unique locators.
- Avoid arbitrary hardcoded waits.
- Preserve existing scenarios during refactoring.
- Validate TypeScript before test execution.
- Execute cross-browser regression after changes.
- Use traces, screenshots, and videos for failure analysis.
- Use centralized expected test data.

Automation implementation errors are tracked separately
from confirmed application defects.

---

## 11. Framework Implementation Status

| Feature | Status |
|---|---|
| Playwright and TypeScript Setup | Implemented |
| Page Object Model | Implemented |
| Reusable Menu Component | Implemented |
| JSON Data-Driven Testing | Implemented |
| Custom Fixtures | Implemented |
| Authentication Storage State | Implemented |
| Cross-Browser Execution | Implemented |
| Parallel Execution Configuration | Implemented |
| Smoke and Regression Tags | Implemented |
| Playwright HTML Reporting | Implemented |
| Failure Screenshots | Implemented |
| Failure Videos | Implemented |
| Failure Traces | Implemented |
| Git Version Control | Implemented |
| Test Coverage Documentation | Implemented and maintained |
| Requirement Traceability Matrix | Implemented for completed modules |
| Faker.js Integration | Planned |
| Reusable Shopping Cart Component | Planned |
| Shopping Cart and Checkout Automation | Planned |
| Allure Reporting | Planned |
| GitHub Actions CI/CD Customization | Planned |
| GitHub Pages Report Publishing | Planned |
| Docker Integration | Planned |
| Dedicated Defect Detection Suite | Planned |
| Final Portfolio Documentation | Planned |

---

## 12. Remaining Scope and Next Milestone

### 12.1 Remaining Functional Modules

| Module | Remaining Scenarios | Status |
|---|---:|---|
| Shopping Cart | 6 | Planned |
| Checkout Information | 6 | Planned |
| Checkout Overview and Completion | 6 | Planned |
| Menu, Navigation and Defect Detection | 7 | Planned |
| **Total Remaining** | **25** | **Planned** |

### 12.2 Current Milestone

Phase 3 - Product Details

- All five planned business scenarios implemented.
- Product details data and locators verified.
- Centralized product dataset extended.
- Reusable assertion helpers implemented.
- Cross-browser regression completion reported.
- Requirement traceability updated.
- Existing authentication and inventory scenarios preserved.
- Phase 3 Learning Handbook pending.

### 12.3 Next Milestone

Phase 4 - Shopping Cart

The next module will focus on shopping cart functionality,
product management, cart badge consistency, product information,
and navigation between inventory and shopping cart pages.

Exact scenario details and application behavior will be
verified before implementation.

---

**Document Status:** In Progress

**Latest Completed Functional Phase:** Phase 3 - Product Details

**Overall Planned Scenario Automation Coverage:** 44.44%

**Maintenance Policy:** Update this document after every
completed functional module and major framework enhancement.