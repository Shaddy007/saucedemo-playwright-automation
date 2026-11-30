# Test Coverage

## 1. Project Overview

| Item | Details |
|---|---|
| Project | SauceDemo E-commerce Automation Framework |
| Application | https://www.saucedemo.com |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Design Pattern | Page Object Model |
| Test Approach | Functional, UI, Smoke, Regression, Negative, E2E |
| Browsers | Chromium, Firefox, WebKit |
| Test Data Management | Centralized JSON datasets |
| Authentication Management | Playwright storageState |
| Reporting | Playwright HTML Report |
| Version Control | Git |
| Current Milestone | Phase 2 - Inventory & Sorting |

## 2. Module Coverage Summary

| Module | Planned | Automated | Remaining | Status |
|---|---:|---:|---:|---|
| Authentication | 8 | 8 | 0 | Completed |
| Inventory & Sorting | 7 | 7 | 0 | Completed |
| Product Details | 5 | 0 | 5 | Pending |
| Shopping Cart | 6 | 0 | 6 | Pending |
| Checkout Information | 6 | 0 | 6 | Pending |
| Checkout Overview & Completion | 6 | 0 | 6 | Pending |
| Menu, Navigation & Defect Detection | 7 | 0 | 7 | Pending |
| **Total** | **45** | **15** | **30** | **In Progress** |

### 2.1 Overall Coverage Metrics

| Metric | Result |
|---|---:|
| Total Planned Scenarios | 45 |
| Automated Scenarios | 15 |
| Remaining Scenarios | 30 |
| Completed Modules | 2 of 7 |
| Overall Planned Scenario Coverage | 33.33% |

Coverage is measured against the project's defined test scenario roadmap.
It does not represent exhaustive application coverage or source code coverage.

---

## 3. Module 1: Authentication

### 3.1 Objective

Validate authentication functionality, credential validation, mandatory
field validation, logout, unauthorized page access, and error message
dismissal across supported browser projects.

### 3.2 Test Scenarios

| Test ID | Test Scenario | Expected Result | Priority | Test Type | Tags |
|---|---|---|---|---|---|
| AUTH-001 | Login with valid credentials | User navigates to the inventory page | High | Positive | @smoke, @regression |
| AUTH-002 | Login with a locked-out user | Login is rejected with a locked-out user error | High | Negative | @negative, @regression |
| AUTH-003 | Login with incorrect password | Login is rejected with an invalid credentials error | High | Negative | @negative, @regression |
| AUTH-004 | Login with empty username | Username required error is displayed | High | Negative, Field Validation | @negative, @regression |
| AUTH-005 | Login with empty password | Password required error is displayed | High | Negative, Field Validation | @negative, @regression |
| AUTH-006 | Verify successful logout | User returns to the login page and the login form is visible | High | Positive | @smoke, @regression |
| AUTH-007 | Verify protected page access without login | Unauthorized user is redirected to the login page with an error message | High | Negative, Access Control | @negative, @regression |
| AUTH-008 | Verify login error message dismissal | Error disappears and the login form remains usable | Medium | Functional, UI | @regression |

### 3.3 Cross-Browser Execution Results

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

### 3.4 Test Execution Summary

| Metric | Result |
|---|---:|
| Unique Test Scenarios | 8 |
| Browser Projects Tested | 3 |
| Total Test Executions | 24 |
| Passed | 24 |
| Failed | 0 |
| Skipped | 0 |
| Reported Pass Rate | 100% |
| Planned Authentication Coverage | 100% |
| Overall Planned Scenario Coverage at Phase 1 Completion | 17.78% |

### 3.5 Framework Implementation

- Page Object Model
- Reusable Menu component
- Centralized JSON test data
- Data-driven authentication testing
- Custom Playwright fixtures
- Independent browser contexts
- Authentication state management using storageState
- Cross-browser execution
- Parallel test execution support
- Smoke, negative, and regression tagging
- HTML test reporting
- Failure screenshots, videos, and traces
- TypeScript static type checking

### 3.6 Requirement Traceability

| Requirement ID | Requirement | Test Coverage | Status |
|---|---|---|---|
| REQ-AUTH-001 | Valid users can authenticate successfully | AUTH-001 | Passed |
| REQ-AUTH-002 | Locked-out users cannot authenticate | AUTH-002 | Passed |
| REQ-AUTH-003 | Invalid credentials must be rejected | AUTH-003 | Passed |
| REQ-AUTH-004 | Username must be mandatory | AUTH-004 | Passed |
| REQ-AUTH-005 | Password must be mandatory | AUTH-005 | Passed |
| REQ-AUTH-006 | Authenticated users can log out | AUTH-006 | Passed |
| REQ-AUTH-007 | Protected pages require authentication | AUTH-007 | Passed |
| REQ-AUTH-008 | Login error messages can be dismissed | AUTH-008 | Passed |

### 3.7 Defect Status

No unexpected defects were reported during the execution
of the eight authentication scenarios.

The locked-out user rejection is expected application behavior
and is not considered a defect.

### 3.8 Scope and Limitations

The authentication module covers the eight planned UI-level scenarios.

The following areas are outside the current authentication test scope:

- User registration
- Password reset
- Multi-factor authentication
- Account recovery
- API-level authentication
- Session expiration
- Security penetration testing
- Protected page access after logout
- Concurrent login session management

The reported 100% coverage represents completion of the planned
authentication scenarios, not exhaustive application coverage.

### 3.9 Execution Commands

Run authentication tests on Chromium:

```powershell
npx playwright test tests/auth/login.spec.ts --project=chromium
```

Run authentication tests across all three browsers:

```powershell
npx playwright test tests/auth/login.spec.ts --project=chromium --project=firefox --project=webkit
```

Run authentication smoke tests:

```powershell
npx playwright test tests/auth/login.spec.ts --grep @smoke
```

Run authentication negative tests:

```powershell
npx playwright test tests/auth/login.spec.ts --grep @negative
```

Run TypeScript type checking:

```powershell
npx tsc --noEmit
```

View HTML report:

```powershell
npx playwright show-report
```

---

## 4. Module 2: Inventory & Sorting

### 4.1 Objective

Validate inventory page navigation, product availability, product data
integrity, image loading, alphabetical sorting, and numerical price
sorting across authenticated browser projects.

Ensure that price sorting does not introduce missing products,
duplicate products, or incorrect product-price associations.

### 4.2 Preconditions

- The SauceDemo application is accessible.
- The standard user account is available.
- Authentication setup completes successfully.
- A valid authentication storageState file is generated.
- The expected product catalog is available in products.json.
- Authenticated browser projects are correctly configured.

### 4.3 Test Scenarios

| Test ID | Test Scenario | Expected Result | Priority | Test Type | Tags |
|---|---|---|---|---|---|
| INV-001 | Verify product inventory count | Inventory page loads with the expected title and six visible product cards | High | Positive, Functional | @smoke, @regression |
| INV-002 | Verify product names and prices | Every expected product exists exactly once with its corresponding name and price | High | Functional, Data Integrity | @regression |
| INV-003 | Verify product images are displayed correctly | Each product has one visible image with the expected source, alternative text, and successful loading status | Medium | Functional, UI | @regression |
| INV-004 | Verify product sorting by name (A-Z) | Products are displayed in ascending alphabetical order after selecting the A-Z option | High | Positive, Functional | @regression |
| INV-005 | Verify product sorting by name (Z-A) | Products are displayed in descending alphabetical order after selecting the Z-A option | High | Positive, Functional | @regression |
| INV-006 | Verify product sorting by price (Low to High) | Products are displayed in ascending numerical price order without changing product-price associations | High | Positive, Functional, Data Integrity | @regression |
| INV-007 | Verify product sorting by price (High to Low) | Products are displayed in descending numerical price order without changing product-price associations | High | Positive, Functional, Data Integrity | @regression |

### 4.4 Detailed Validation Coverage

| Test ID | Validated Areas |
|---|---|
| INV-001 | Inventory URL, page title, product count, product card visibility |
| INV-002 | Product existence, uniqueness, card visibility, exact product name, formatted product price |
| INV-003 | Product existence, image count, image visibility, image source, alternative text, image loading status, positive natural dimensions |
| INV-004 | Initial descending order, selected sorting option, complete ascending name sequence |
| INV-005 | Initial ascending order, selected sorting option, complete descending name sequence |
| INV-006 | Initial descending price order, selected sorting option, complete ascending price sequence, product-price integrity |
| INV-007 | Initial ascending price order, selected sorting option, complete descending price sequence, product-price integrity |

### 4.5 Product Test Data

Product information is maintained in:

`test-data/products.json`

The dataset acts as a centralized regression baseline for inventory
validation and can be reused by future Product Details, Shopping Cart,
and Checkout modules.

| Product Name | Expected Price (USD) |
|---|---:|
| Sauce Labs Backpack | 29.99 |
| Sauce Labs Bike Light | 9.99 |
| Sauce Labs Bolt T-Shirt | 15.99 |
| Sauce Labs Fleece Jacket | 49.99 |
| Sauce Labs Onesie | 7.99 |
| Test.allTheThings() T-Shirt (Red) | 15.99 |

The expected catalog contains six products.

Prices are stored as numeric values to support numerical sorting
and future financial calculations.

Currency formatting is applied when comparing expected prices
with the application UI.

#### Verified Product Image Sources

| Product | Expected Image Source |
|---|---|
| Sauce Labs Backpack | `/assets/sauce-backpack-1200x1500-CjRW-Djj.jpg` |
| Sauce Labs Bike Light | `/assets/bike-light-1200x1500-DxcZRFOA.jpg` |
| Sauce Labs Bolt T-Shirt | `/assets/bolt-shirt-1200x1500-mR0ldpVS.jpg` |
| Sauce Labs Fleece Jacket | `/assets/sauce-pullover-1200x1500-BfbI-PSd.jpg` |
| Sauce Labs Onesie | `/assets/red-onesie-1200x1500-BrSuq0ic.jpg` |
| Test.allTheThings() T-Shirt (Red) | `/assets/red-tatt-1200x1500-E-qp6aYf.jpg` |

Expected image alternative text matches the corresponding product name
in the verified application baseline.

Image validation checks the following browser DOM properties:

- `complete`
- `naturalWidth`
- `naturalHeight`

An image is considered successfully loaded when its loading is complete
and both natural dimensions are greater than zero.

### 4.6 Verified Inventory Locators

The Playwright configuration uses `data-test` as the test ID attribute.

| Element | Locator or Test ID |
|---|---|
| Inventory Page Title | `title` |
| Inventory Container | `inventory-container` |
| Inventory List | `inventory-list` |
| Product Card | `inventory-item` |
| Product Name | `inventory-item-name` |
| Product Price | `inventory-item-price` |
| Product Image | `img` scoped within the product card |
| Sorting Dropdown | `product-sort-container` |

Locators were established through Playwright Codegen and application
DOM inspection before implementation.

Product-specific image and image-link test IDs were also inspected
for future reuse.

### 4.7 Sorting Test Data

| Sorting Option | Application Value | Validation Criteria |
|---|---|---|
| Name (A to Z) | `az` | Ascending alphabetical order |
| Name (Z to A) | `za` | Descending alphabetical order |
| Price (low to high) | `lohi` | Ascending numerical price order |
| Price (high to low) | `hilo` | Descending numerical price order |

#### Data-Driven Sorting Scenarios

| Test ID | Initial Sorting Option | Target Sorting Option | Sorting Criteria |
|---|---|---|---|
| INV-004 | `za` | `az` | Name |
| INV-005 | `az` | `za` | Name |
| INV-006 | `hilo` | `lohi` | Price |
| INV-007 | `lohi` | `hilo` | Price |

The sorting tests establish and validate an opposite initial
sorting order before selecting the target sorting option.

Expected sorting sequences are generated from the centralized
product dataset rather than collected from the current UI output.

Name sorting uses English alphabetical comparison.

Price sorting uses numerical comparators before applying
currency formatting.

Products with equal prices are not required to follow a specific
secondary ordering rule because no such requirement has been established.

Each sorting dataset generates an independently registered
Playwright test with its original test ID.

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

### 4.9 Test Execution Summary

| Metric | Result |
|---|---:|
| Unique Test Scenarios | 7 |
| Browser Projects Tested | 3 |
| Total Business Test Executions | 21 |
| Passed Business Test Executions | 21 |
| Failed Business Test Executions | 0 |
| Skipped Business Test Executions | 0 |
| Authentication Setup Executions | 1 |
| Total Executions Including Setup | 22 |
| Reported Pass Rate | 100% |
| Planned Inventory Coverage | 100% |
| Overall Planned Scenario Coverage at Phase 2 Completion | 33.33% |

The authentication setup execution is counted as framework
infrastructure and is not included in the planned business
scenario count.

### 4.10 Framework Implementation

- Inventory Page Object
- Reusable inventory navigation method
- Product-specific locator scoping
- Exact product name matching
- Centralized JSON product catalog
- Reusable product name, price, and image locators
- Reusable product sorting method
- TypeScript Union Types for sorting options
- TypeScript Record utility type for expected sorting sequences
- Custom InventoryPage fixture
- Authenticated browser projects
- Authentication state reuse using storageState
- Retryable Playwright assertions
- Image source and alternative text validation
- Broken image detection using browser DOM properties
- Retryable image loading validation using expect.poll()
- Named execution steps using test.step()
- Numerical and alphabetical sorting validation
- Product-price integrity validation
- Data-driven sorting test parameterization
- Independent test registration and reporting
- Cross-browser regression testing

### 4.11 Requirement Traceability

| Requirement ID | Requirement | Test Coverage | Status |
|---|---|---|---|
| REQ-INV-001 | The inventory page must display all expected product cards | INV-001 | Passed |
| REQ-INV-002 | Each product must display its expected name and corresponding price | INV-002 | Passed |
| REQ-INV-003 | Each product must display a visible and successfully loaded image with its expected source and alternative text | INV-003 | Passed |
| REQ-INV-004 | Products must be sortable by name in ascending alphabetical order | INV-004 | Passed |
| REQ-INV-005 | Products must be sortable by name in descending alphabetical order | INV-005 | Passed |
| REQ-INV-006 | Products must be sortable by price in ascending numerical order while preserving product-price integrity | INV-006 | Passed |
| REQ-INV-007 | Products must be sortable by price in descending numerical order while preserving product-price integrity | INV-007 | Passed |

### 4.12 Refactoring Summary

The four sorting scenarios were initially implemented as
individual test cases to establish and validate their behavior.

They were subsequently refactored into a reusable,
data-driven implementation.

| Area | Before Refactoring | After Refactoring |
|---|---|---|
| Sorting Test Implementations | 4 individual implementations | 1 reusable implementation |
| Sorting Test Cases | 4 | 4 |
| Expected Data Preparation | Repeated | Centralized |
| Sorting Configuration | Individual test logic | Structured TypeScript datasets |
| Test IDs | INV-004 to INV-007 | Preserved |
| Product Integrity Assertions | Implemented | Preserved |
| Named Execution Steps | Implemented | Preserved |
| Total Inventory Scenarios | 7 | 7 |
| Cross-Browser Coverage | 3 browser projects | 3 browser projects |

The refactoring was followed by static type checking,
test discovery, targeted sorting test execution,
inventory regression testing, and complete project regression.

No additional business scenarios were introduced during refactoring.

### 4.13 Defect Status

No unexpected functional defects were reported during the execution
of the seven planned inventory scenarios using the standard user account.

Browser console warnings and unauthorized resource messages were
observed during application exploration.

Their cause, reproducibility, and impact on business functionality
have not been established. Therefore, they are not classified
as confirmed defects at this stage.

Special-user defect investigation is planned for a later phase.

### 4.14 Scope and Limitations

The Inventory & Sorting module covers seven planned UI-level scenarios.

The following areas are outside the current inventory test scope:

- Product details page validation
- Product description validation
- Add-to-cart functionality
- Remove-from-cart functionality
- Shopping cart badge validation
- Checkout functionality
- Backend inventory database validation
- API-level inventory validation
- Inventory performance and load testing
- Responsive layout testing across mobile devices
- Comprehensive accessibility testing
- Pixel-level visual regression testing
- Special-user defect investigation

Additional limitations:

- Expected product data is based on a manually verified
  application catalog rather than official business specifications.

- Exact image source paths contain build-specific filename suffixes.
  A future application deployment may require baseline review.

- Image source validation does not guarantee that image file contents
  remain visually identical.

- Alternative text validation alone does not establish
  accessibility compliance.

- Equal-price products may appear in either relative order because
  a secondary sorting requirement has not been established.

- Sorting tests verify DOM element order. They do not perform
  pixel-level validation of visual layout.

- Each sorting test uses an opposite sorting option as its
  initial state. A defect in that initial sorting option may
  cause a related test to fail during precondition validation.

- Catalog validation stops at the first failed assertion
  within an individual test execution.

The reported 100% inventory coverage represents completion
of the seven planned scenarios, not exhaustive inventory testing.

### 4.15 Execution Commands

Run inventory tests on authenticated Chromium:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated
```

Run inventory tests in headed mode:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --headed
```

Run inventory tests across all three authenticated browser projects:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --project=firefox-authenticated --project=webkit-authenticated
```

Run inventory smoke tests:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --grep @smoke
```

Run inventory regression tests:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --grep @regression
```

Run image validation:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --grep INV-003
```

Run all four sorting scenarios:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --grep "INV-00[4-7]"
```

List inventory tests:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --list
```

Debug an inventory test:

```powershell
npx playwright test tests/inventory/inventory.spec.ts --project=chromium-authenticated --grep INV-003 --debug
```

---

## 5. Overall Requirement Traceability Summary

| Module | Planned Requirements | Covered Requirements | Remaining | Coverage |
|---|---:|---:|---:|---:|
| Authentication | 8 | 8 | 0 | 100% |
| Inventory & Sorting | 7 | 7 | 0 | 100% |
| Product Details | 5 | 0 | 5 | 0% |
| Shopping Cart | 6 | 0 | 6 | 0% |
| Checkout Information | 6 | 0 | 6 | 0% |
| Checkout Overview & Completion | 6 | 0 | 6 | 0% |
| Menu, Navigation & Defect Detection | 7 | 0 | 7 | 0% |
| **Total** | **45** | **15** | **30** | **33.33%** |

The requirement identifiers are internally defined for this
automation portfolio. They are not official Sauce Labs requirement IDs.

The requirement counts follow a one-to-one mapping with the
planned business test scenarios.

---

## 6. Overall Cross-Browser Regression Results

### 6.1 Browser Execution Matrix

| Module | Chromium | Firefox | WebKit | Total |
|---|---:|---:|---:|---:|
| Authentication | 8 | 8 | 8 | 24 |
| Inventory & Sorting | 7 | 7 | 7 | 21 |
| Authentication Setup | 1 | - | - | 1 |
| **Total** | **16** | **15** | **15** | **46** |

### 6.2 Overall Test Execution Summary

| Metric | Result |
|---|---:|
| Unique Business Test Scenarios | 15 |
| Browser Engines Tested | 3 |
| Business Test Executions | 45 |
| Authentication Setup Executions | 1 |
| Total Test Executions | 46 |
| Passed | 46 |
| Failed | 0 |
| Skipped | 0 |
| Reported Pass Rate | 100% |
| Overall Planned Scenario Coverage | 33.33% |

### 6.3 Execution Evidence

The execution results documented in this report are based on
reported local test completion confirmations.

The Playwright HTML report provides detailed execution evidence,
including individual test results, browser projects, durations,
named test steps, and failure artifacts when applicable.

The latest report can be opened using:

```powershell
npx playwright show-report
```

Generated reports are local execution artifacts and may be
overwritten by subsequent test runs.

Permanent execution evidence, including dated reports and
commit-specific execution records, can be archived in a future phase.

---

## 7. Framework Architecture and Features

### 7.1 Implemented Framework Features

| Feature | Status |
|---|---|
| Playwright with TypeScript | Implemented |
| Page Object Model | Implemented |
| Reusable Menu Component | Implemented |
| Centralized JSON User Dataset | Implemented |
| Centralized JSON Product Dataset | Implemented |
| Data-Driven Authentication Tests | Implemented |
| Data-Driven Inventory Sorting Tests | Implemented |
| Custom Playwright Fixtures | Implemented |
| Authentication Setup Project | Implemented |
| Authentication State Reuse | Implemented |
| Authenticated Browser Projects | Implemented |
| Unauthenticated Browser Projects | Implemented |
| Independent Browser Contexts | Implemented |
| Cross-Browser Execution | Implemented |
| Parallel Execution Support | Implemented |
| Smoke, Regression, and Negative Tags | Implemented |
| Retryable Assertions | Implemented |
| Named Test Steps | Implemented |
| HTML Reporting | Implemented |
| Failure Screenshots | Implemented |
| Failure Videos | Implemented |
| Failure Traces | Implemented |
| TypeScript Static Type Checking | Implemented |
| Git Version Control | Implemented |
| Test Coverage Documentation | Implemented |
| Requirement Traceability | Implemented |

### 7.2 Pending Framework Features

| Feature | Status |
|---|---|
| Product Details Page Object | Pending |
| Shopping Cart Page Object | Pending |
| Checkout Page Objects | Pending |
| Additional Reusable Components | Pending |
| Checkout JSON Test Data | Pending |
| Faker.js Test Data Generation | Pending |
| Allure Reporting | Pending |
| GitHub Actions Customization | Pending |
| GitHub Pages Report Publishing | Pending |
| Docker Integration | Pending |
| Special-User Defect Detection | Pending |
| Professional Defect Documentation | Pending |
| Final Portfolio Documentation | Pending |

A starter GitHub Actions workflow exists in the repository.
Production-oriented CI customization and report publishing
remain pending.

### 7.3 Current Project Structure

```text
saucedemo-playwright-automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── components/
│   └── Menu.ts
├── docs/
│   └── test-coverage.md
├── fixtures/
│   └── testFixtures.ts
├── pages/
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── playwright/
│   └── .auth/
│       └── standard-user.json
├── test-data/
│   ├── users.json
│   └── products.json
├── tests/
│   ├── auth/
│   │   └── login.spec.ts
│   ├── inventory/
│   │   └── inventory.spec.ts
│   ├── setup/
│   │   └── auth.setup.ts
│   └── example.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

The authentication state file is generated during setup
and must remain excluded from Git version control.

The starter example test is excluded from the business test suite.

### 7.4 Custom Fixtures

| Fixture | Responsibility |
|---|---|
| `loginPage` | Provides a reusable LoginPage instance |
| `menu` | Provides a reusable Menu component instance |
| `inventoryPage` | Provides a reusable InventoryPage instance |

Custom fixtures are test-scoped and initialized when required.

Each test receives an independent browser context managed by
Playwright.

### 7.5 Browser Project Configuration

| Project | Authentication State | Purpose |
|---|---|---|
| setup | Fresh context | Generate standard user authentication state |
| chromium | Fresh context | Authentication and future defect testing |
| firefox | Fresh context | Authentication and future defect testing |
| webkit | Fresh context | Authentication and future defect testing |
| chromium-authenticated | Saved authentication state | Authenticated business functionality |
| firefox-authenticated | Saved authentication state | Authenticated business functionality |
| webkit-authenticated | Saved authentication state | Authenticated business functionality |

Authenticated browser projects depend on the setup project.

Authentication tests use fresh browser contexts to avoid
interference from previously authenticated sessions.

---

## 8. Test Strategy and Design Principles

The framework follows the following automation and
software engineering principles:

- Page Object Model
- Separation of Concerns
- Don't Repeat Yourself (DRY)
- Single Source of Truth for expected test data
- Arrange, Act, Assert (AAA)
- Test isolation
- Data-driven testing
- Stable and scoped locators
- Retryable web-first assertions
- Independent test registration
- Requirement traceability
- Incremental implementation
- Regression testing after refactoring
- Meaningful Git commit history

Expected business data is maintained separately from
application interactions.

Page Objects encapsulate locators and reusable actions,
while test files contain scenario-specific assertions
and expected behavior.

---

## 9. Overall Defect Status

No unexpected functional defects have been reported within
the completed Authentication and Inventory scenarios.

Expected negative application behavior is not classified
as a defect.

Unverified browser console errors and warnings require
further investigation before defect classification.

Future defect testing will investigate the behavior of
SauceDemo's special user accounts, including:

- problem_user
- performance_glitch_user
- error_user
- visual_user

Defect detection and reporting will be implemented in
the relevant project phase.

The absence of reported defects within the completed
test scope does not establish that the entire application
is defect-free.

---

## 10. Overall Execution Commands

### 10.1 Run All Implemented Tests

```powershell
npx playwright test
```

### 10.2 Run All Tests in Headed Mode

```powershell
npx playwright test --headed
```

### 10.3 List All Registered Tests

```powershell
npx playwright test --list
```

### 10.4 Run Smoke Tests

```powershell
npx playwright test --grep @smoke
```

### 10.5 Run Regression Tests

```powershell
npx playwright test --grep @regression
```

### 10.6 Run Negative Tests

```powershell
npx playwright test --grep @negative
```

### 10.7 Run Authentication Setup

```powershell
npx playwright test --project=setup
```

### 10.8 Run Tests with Two Workers

```powershell
npx playwright test --workers=2
```

### 10.9 Run TypeScript Static Type Checking

```powershell
npx tsc --noEmit
```

### 10.10 Open HTML Test Report

```powershell
npx playwright show-report
```

### 10.11 Open Playwright UI Mode

```powershell
npx playwright test --ui
```

### 10.12 Open Playwright Codegen

```powershell
npx playwright codegen --browser=chromium --target=playwright-test --test-id-attribute=data-test https://www.saucedemo.com
```

---

## 11. Overall Scope and Limitations

The project currently covers Authentication and Inventory & Sorting.

The remaining business modules are planned but have not yet
been implemented or validated.

The current framework focuses on browser-based functional automation.

The following are not established by the current test results:

- Complete end-to-end shopping journey validation
- Comprehensive API testing
- Database validation
- Production security certification
- Performance benchmarking
- Complete accessibility compliance
- Comprehensive responsive design validation
- Pixel-level visual regression coverage
- Real payment processing
- Exhaustive application coverage

The SauceDemo application is a demonstration application.
Its available business functionality differs from a complete
production e-commerce system.

Cross-browser testing currently covers Chromium, Firefox,
and WebKit browser engines. WebKit execution does not constitute
testing the actual Safari browser.

Passing all implemented scenarios does not guarantee that
untested functionality is defect-free.

---

## 12. Project Progress and Next Milestone

| Phase | Module | Completed | Planned | Status |
|---|---|---:|---:|---|
| Phase 1 | Authentication | 8 | 8 | Completed |
| Phase 2 | Inventory & Sorting | 7 | 7 | Completed |
| Phase 3 | Product Details | 0 | 5 | Pending |
| Phase 4 | Shopping Cart | 0 | 6 | Pending |
| Phase 5 | Checkout Information | 0 | 6 | Pending |
| Phase 6 | Checkout Overview & Completion | 0 | 6 | Pending |
| Phase 7 | Menu, Navigation & Defect Detection | 0 | 7 | Pending |
| **Total** | | **15** | **45** | **In Progress** |

### Current Milestone Summary

- Authentication: 8 of 8 scenarios completed.
- Inventory & Sorting: 7 of 7 scenarios completed.
- Overall business scenarios: 15 of 45 completed.
- Overall planned scenario coverage: 33.33%.
- Reported business test executions: 45 passed.
- Reported authentication setup executions: 1 passed.
- Total reported regression executions: 46 passed.

### Next Milestone

Phase 3 - Product Details

The next phase will focus on verified product details functionality,
reusable product navigation, and product information validation.

Detailed scenarios and expected results will be established
after application exploration and locator verification.