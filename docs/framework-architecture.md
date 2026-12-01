# Framework Architecture

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Test Automation |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Architecture | Layered Page Object Model |
| Current Milestone | Phase 8 - Global Framework Refactoring |
| Baseline Version | v1.0.0 |
| Target Release | v1.1.0 |
| Implementation Status | Completed |
| Local Regression Status | Verified |

## 2. Architecture Objectives

- Improve framework maintainability.
- Eliminate unnecessary code duplication.
- Separate application interactions from business validation.
- Centralize reusable test data and types.
- Introduce reusable business workflows.
- Improve dependency injection.
- Preserve existing functional test coverage.
- Preserve independent test execution.
- Maintain cross-browser compatibility.
- Preserve known application defect detection.
- Simplify test execution through npm scripts.

## 3. Architecture Principles

| Principle | Implementation |
|---|---|
| DRY | Centralized reusable functions |
| Separation of Concerns | Dedicated framework layers |
| Single Responsibility | Focused modules and classes |
| Single Source of Truth | Centralized product data |
| Dependency Injection | Custom Playwright fixtures |
| Composition | Reusable Page Objects and components |
| Fail-Fast | Descriptive errors for invalid product IDs |
| Test Isolation | Independent browser contexts |
| Maintainability | Shared assertions and workflows |
| Type Safety | Shared TypeScript types |

## 4. Framework Architecture Diagram

```mermaid
flowchart TD
    A[Playwright Test Runner] --> B[Business Test Suites]
    B --> C[Assertion Layer]
    B --> D[Workflow Layer]
    B --> E[Custom Fixtures]
    B --> H[Test Data]
    D --> C
    D --> F[Page Objects]
    C --> F
    C --> G[Reusable Components]
    C --> H
    C --> I[Utilities]
    E --> F
    E --> G
    E --> H
    H --> J[JSON Test Data]
    H --> K[Faker.js Customer Factory]
    F --> L[SauceDemo Application]
    G --> L
    A --> M[Authentication Setup]
    M --> N[Storage State]
    N --> A
    A --> O[HTML Report]
    B --> P[Defect Evidence]
    P --> Q[Bug Reports]
```

## 5. Directory Structure

```text
saucedemo-playwright-automation/
|
|-- assertions/
|   |-- cartAssertions.ts
|   |-- inventoryAssertions.ts
|   |-- checkoutAssertions.ts
|
|-- components/
|   |-- Menu.ts
|   |-- ShoppingCart.ts
|
|-- fixtures/
|   |-- testFixtures.ts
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
|-- test-data/
|   |-- users.json
|   |-- products.json
|   |-- productData.ts
|   |-- customerFactory.ts
|
|-- utils/
|   |-- priceCalculator.ts
|
|-- workflows/
|   |-- cartWorkflow.ts
|   |-- checkoutWorkflow.ts
|
|-- tests/
|   |-- auth/
|   |-- inventory/
|   |-- product-details/
|   |-- cart/
|   |-- checkout-information/
|   |-- checkout-overview/
|   |-- menu/
|   |-- defects/
|   |-- setup/
|
|-- docs/
|   |-- framework-architecture.md
|   |-- test-coverage.md
|   |-- bug-reports/
|       |-- BUG-001.md
|       |-- BUG-002.md
|
|-- .github/
|   |-- workflows/
|
|-- playwright.config.ts
|-- tsconfig.json
|-- package.json
|-- package-lock.json
|-- .gitignore
```

Generated reports, browser authentication state,
test results and dependencies are excluded from
the permanent source structure.

## 6. Framework Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Tests | Define business scenarios and scenario-specific validations |
| Assertions | Verify expected application behavior |
| Workflows | Combine reusable business actions |
| Page Objects | Define page locators and interactions |
| Components | Manage reusable interface elements |
| Fixtures | Provide test-scoped dependencies |
| Test Data | Provide static expectations and synthetic inputs |
| Utilities | Provide independent calculations and formatting |
| Configuration | Manage projects, execution and reporting |
| Documentation | Maintain coverage, architecture and defect records |

## 7. Centralized Product Data

File:

`test-data/productData.ts`

Responsibilities:

- Import the existing product JSON dataset.
- Derive a shared Product type.
- Export the product collection as a readonly array.
- Retrieve products using stable identifiers.
- Throw descriptive errors for missing products.

Public exports:

- Product
- products
- getProductById()

The readonly array prevents accidental array mutation
at TypeScript compile time. It does not provide deep
runtime immutability.

## 8. Shared Assertion Layer

### 8.1 Cart Assertions

File:

`assertions/cartAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyCartBadge() | Validate empty and populated badge states |
| verifyCartPage() | Validate shopping cart page readiness |
| verifyCartItem() | Validate individual product information |
| verifyCartContents() | Validate complete expected cart contents |

### 8.2 Inventory Assertions

File:

`assertions/inventoryAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyInventoryPage() | Validate inventory readiness |
| verifyInventoryProductState() | Validate individual product button state |
| verifyInventoryProductStates() | Validate the complete inventory state |

### 8.3 Checkout Assertions

File:

`assertions/checkoutAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyCheckoutInformationPage() | Validate checkout form readiness |
| verifyCustomerInformation() | Validate entered customer information |
| verifyEmptyForm() | Validate empty form state |
| verifyValidationError() | Validate expected checkout errors |
| verifyCheckoutOverview() | Validate overview navigation and badge |
| verifyCheckoutOverviewPage() | Validate order summary readiness |
| verifyOverviewItems() | Validate order products and quantities |
| verifyPaymentAndShipping() | Validate payment and shipping information |
| verifySubtotal() | Validate expected subtotal |
| verifyTaxAndTotal() | Validate tax and final total |
| verifyOrderCompletion() | Validate successful order confirmation |

Expected product counts and financial totals are
passed explicitly to reusable functions where required.

Shared assertions remain separate from Page Objects.

## 9. Reusable Workflow Layer

### 9.1 Cart Workflow

File:

`workflows/cartWorkflow.ts`

| Function | Responsibility |
|---|---|
| addProducts() | Add selected products and validate state transitions |
| prepareCheckoutCart() | Prepare and validate a populated cart |

### 9.2 Checkout Workflow

File:

`workflows/checkoutWorkflow.ts`

| Function | Responsibility |
|---|---|
| openCheckoutInformation() | Navigate to checkout information |
| fillAndVerifyCustomer() | Enter and validate customer information |

### 9.3 Checkout Preparation Flow

```mermaid
flowchart TD
    A[Start Independent Test] --> B[Open Inventory]
    B --> C[Verify Empty Cart]
    C --> D[Add Selected Products]
    D --> E[Verify Cart Badge]
    E --> F[Open Shopping Cart]
    F --> G[Validate Cart Contents]
    G --> H[Open Checkout Information]
    H --> I[Fill Synthetic Customer Data]
    I --> J[Verify Entered Information]
    J --> K[Continue to Scenario-Specific Testing]
```

Workflows are reusable test preparation operations.

They do not introduce dependencies between
independent business tests.

## 10. Page Objects and Components

The framework retains seven Page Objects and two
reusable interface components.

### Page Objects

- LoginPage
- InventoryPage
- ProductDetailsPage
- CartPage
- CheckoutInformationPage
- CheckoutOverviewPage
- CheckoutCompletePage

### Components

- Menu
- ShoppingCart

Page Objects focus on application locators and
interactions rather than complete business scenarios.

## 11. Dependency Injection

ProductDetailsPage supports receiving an existing
ShoppingCart instance.

The custom fixture supplies the test-scoped
ShoppingCart dependency.

```typescript
productDetailsPage: async ({ page, shoppingCart }, use) => {
  const productDetailsPage = new ProductDetailsPage(
    page,
    shoppingCart
  );

  await use(productDetailsPage);
},
```

Benefits:

- Reuse the existing component instance.
- Reduce unnecessary object creation.
- Improve dependency visibility.
- Preserve independent test contexts.
- Maintain backward-compatible construction.

The framework retains ten custom fixtures.

## 12. Authentication and Test Isolation

The existing authentication architecture is preserved.

| Execution Category | Authentication Strategy |
|---|---|
| Authentication tests | Fresh browser context |
| Standard business tests | Authenticated storage state |
| Defect detection tests | Direct problem_user login |

Authentication state:

`playwright/.auth/standard-user.json`

Authentication state must not be committed to Git.

Every business test receives an independent
browser context.

## 13. Financial Calculation Strategy

File:

`utils/priceCalculator.ts`

Reusable functions:

- toCents()
- formatCurrency()
- calculateOrderTotals()

The framework calculates expected monetary values
using integer cents.

Repeated currency formatting is centralized where
applicable.

Expected financial calculations remain independent
of the application's displayed totals.

The current financial test dataset uses one unit
per selected product.

## 14. Known Defect Handling

### 14.1 Confirmed Defects

| Bug ID | Test ID | Defect | Status |
|---|---|---|---|
| BUG-001 | DEF-001 | Incorrect product images | Open |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart | Open |

### 14.2 Expected Failure Strategy

The correct business assertions remain in place.

Conditional expected failure annotations are used
to track known application defects.

DEF-001 uses a more specific known-defect signature:

```typescript
const knownDefectSignature =
  uniqueActualImages === 1 &&
  mismatchedImages.length === products.length;
```

This requires the complete catalog to display
mismatched images with a shared image source.

The signature does not explicitly require a specific
incorrect image filename.

DEF-002 retains its existing comparison of button
visibility, cart badge values and actual cart contents.

Known defects are not skipped.

Successful Playwright outcomes include expected
defect failures and must not be interpreted as
successful application behavior for those scenarios.

## 15. Test Tag Strategy

| Tag | Purpose |
|---|---|
| @smoke | Selected critical functionality |
| @regression | Standard regression coverage |
| @negative | Invalid inputs and authorization scenarios |
| @e2e | Complete authenticated purchase workflow |
| @defect | Dedicated known-defect detection |

Phase 8 improves negative tag consistency for:

- AUTH-008
- CI-002
- CI-003
- CI-004
- CI-005
- MENU-005

Existing scenario identifiers remain unchanged.

## 16. NPM Execution Scripts

| Command | Purpose |
|---|---|
| npm test | Complete test execution |
| npm run test:list | Test discovery |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression-tagged tests |
| npm run test:negative | Negative testing |
| npm run test:defects | Known-defect detection |
| npm run test:e2e | Authenticated purchase workflow |
| npm run test:headed | Visible browser execution |
| npm run test:ui | Interactive Playwright UI |
| npm run report | Open HTML report |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency security audit |

No new dependency was introduced during Phase 8.

## 17. Starter Code Cleanup

The unused starter test was removed:

`tests/example.spec.ts`

The corresponding configuration exclusion was
also removed.

The starter test was previously excluded from
business test execution.

Its deletion does not reduce the planned business
scenario count.

## 18. Technical Issue - CART-005 Timeout

| Field | Details |
|---|---|
| Issue ID | TECH-PERF-001 |
| Category | Automation execution timeout |
| Test ID | CART-005 |
| Affected Browser | Firefox |
| Affected Project | firefox-authenticated |
| Initial Timeout | 30 seconds |
| Updated Timeout | 60 seconds |
| Evidence | Playwright execution trace |
| Status | Fix verified in latest full regression |

### Observed Behavior

The initial post-refactoring regression reported
one unexpected failure.

CART-005 exceeded its overall 30-second execution
timeout during repeated product removal and
remaining-cart validation.

The trace showed completed assertions before the
overall timeout was reached.

No explicit application assertion mismatch was
identified in the reviewed trace.

### Possible Contributing Factors

- Repeated full-cart validation.
- Browser initialization overhead.
- Parallel browser execution.
- Available system resources.
- Overall scenario complexity.

Resource contention remains a possible contributing
factor rather than a proven root cause.

### Resolution

A scenario-specific timeout was added:

```typescript
test.setTimeout(60_000);
```

The timeout applies to CART-005 across configured
browser projects.

The global timeout configuration remains unchanged.

### Rejected Alternatives

- Removing required business assertions.
- Adding arbitrary fixed delays.
- Increasing every test's timeout.
- Introducing retries solely to hide the failure.
- Reducing coverage to improve execution time.

### Retest Result

The subsequent full regression completed successfully.

```text
Running 136 tests using 6 workers
  136 passed (2.8m)
```

The previous timeout did not reproduce during
this regression execution.

A single successful execution does not establish
long-term test stability.

## 19. Regression Execution History

| Execution | Successful Outcomes | Unexpected Failures | Duration |
|---|---:|---:|---|
| Phase 7 baseline | 136 | 0 | 2.6 minutes |
| Phase 8 initial regression | 135 | 1 | 3.3 minutes |
| Phase 8 after timeout fix | 136 | 0 | 2.8 minutes |

Execution durations are recorded observations,
not controlled performance benchmarks.

## 20. Final Verification Results

### TypeScript

Command:

```powershell
npm run typecheck
```

Result:

Completed without reported compilation errors.

### Test Discovery

Command:

```powershell
npm run test:list
```

Observed result:

```text
Total: 136 tests in 9 files
```

### Cross-Browser Regression

Command:

```powershell
npm test
```

Observed result:

```text
Running 136 tests using 6 workers
  136 passed (2.8m)
```

### Dependency Security

Command:

```powershell
npm run audit:deps
```

Observed result:

```text
found 0 vulnerabilities
```

The dependency audit result represents the
installed dependency tree and advisory database
at the time of execution.

## 21. Consolidated Regression Summary

| Metric | Result |
|---|---:|
| Functional Modules | 7 |
| Planned Business Scenarios | 45 |
| Automated Business Scenarios | 45 |
| Standard Functional Scenarios | 43 |
| Dedicated Defect Scenarios | 2 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup Executions | 1 |
| Total Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Successful Playwright Outcomes | 136 |
| Unexpected Failures | 0 |
| Confirmed Unique Application Defects | 2 |
| Parallel Workers | 6 |
| Recorded Duration | 2.8 minutes |
| Reported Dependency Vulnerabilities | 0 |
| Planned Scenario Automation Coverage | 100% |

Outcome classification follows the configured
standard and expected-failure test strategies.

The latest aggregate regression output has been
verified. Individual defect attachments were not
independently reviewed again during Phase 8.

## 22. Architecture Comparison

| Feature | Before Phase 8 | After Phase 8 |
|---|---|---|
| Product lookup | Duplicated across suites | Centralized |
| Product type | Repeated declarations | Shared type |
| Cart assertions | Local helpers | Shared assertion module |
| Inventory assertions | Repeated helpers | Shared assertion module |
| Checkout assertions | Local helpers | Dedicated assertion module |
| Cart preparation | Repeated logic | Shared workflow |
| Checkout preparation | Repeated logic | Shared workflow |
| Component injection | Partial | Improved |
| Currency formatting | Repeated formatting | Shared utility |
| NPM scripts | None | 12 scripts |
| Starter test | Present | Removed |
| CART-005 timeout | 30 seconds | 60 seconds |
| Automated scenario count | 45 | 45 |
| Known defect count | 2 | 2 |
| Total executions | 136 | 136 |

## 23. Architecture Trade-Offs

Separate assertion and workflow modules were
selected instead of:

- Repeating helpers in every test suite.
- Placing all assertions inside Page Objects.
- Creating a single oversized helper module.
- Introducing unnecessary inheritance.
- Sharing global browser instances.

The selected architecture favors focused modules,
composition and test-scoped dependencies.

## 24. Limitations

- Scenario count preservation does not independently
  prove assertion-by-assertion equivalence.
- Regression duration varies with execution conditions.
- Long-term test stability requires repeated executions.
- Known defect signatures do not cover every possible
  application defect.
- Individual Phase 8 defect evidence requires report
  review for attachment-level confirmation.
- No new functional scenario was introduced.
- No dependency upgrade was performed.
- Allure reporting remains outside the completed scope.
- CI/CD customization and Docker integration remain planned.

## 25. Remaining Roadmap

| Phase | Milestone |
|---|---|
| Phase 9 | Allure Reporting Integration |
| Phase 10 | GitHub Actions CI/CD |
| Phase 11 | GitHub Pages Report Publishing |
| Phase 12 | Docker Integration |
| Phase 13 | Final Regression and Documentation |
| Phase 14 | GitHub Portfolio Preparation |

---

**Document Status:** Completed

**Framework Milestone:** Phase 8

**Local Regression:** Verified

**Automated Business Scenarios:** 45

**Successful Playwright Outcomes:** 136

**Unexpected Failures:** 0

**Confirmed Application Defects:** 2

**Target Release:** v1.1.0

**Next Milestone:** Allure Reporting Integration

---

## 26. Phase 9 - Reporting Architecture Extension

Phase 9 extends the existing layered framework
with centralized reporting metadata and execution
verification utilities.

### 26.1 Additional Source Files

| File | Responsibility |
|---|---|
| reporting/allureMetadata.ts | Centralized reporting metadata |
| scripts/clean-allure.cjs | Generated report cleanup |
| scripts/verify-allure.cjs | Independent outcome verification |
| allurerc.mjs | Allure configuration and history |
| docs/reporting.md | Reporting documentation |

### 26.2 Reporting Layer Responsibilities

The reporting layer is responsible for:

- Business feature classification.
- Scenario identifiers.
- Test severity mapping.
- Browser project labels.
- Known defect traceability.
- Report generation configuration.

The reporting layer does not replace Page Objects,
assertions, workflows or business test scenarios.

### 26.3 Updated Framework Metrics

| Metric | Phase 8 | Phase 9 |
|---|---:|---:|
| Business scenarios | 45 | 45 |
| Page Objects | 7 | 7 |
| Custom fixtures | 10 | 11 |
| Reusable components | 2 | 2 |
| Shared assertion functions | 18 | 18 |
| Workflow functions | 4 | 4 |
| NPM scripts | 12 | 18 |
| Browser engines | 3 | 3 |
| Confirmed application defects | 2 | 2 |

### 26.4 Configured Reporters

- Line
- HTML
- JSON
- Allure

### 26.5 Reporting Principles

- Preserve native Playwright debugging.
- Centralize reporting metadata.
- Retain business evidence.
- Separate expected failures from normal passes.
- Keep generated reports outside source control.
- Preserve history across independent executions.

### 26.6 Verification Status

Reporting implementation and manual inspection
were confirmed by the project owner.

The Phase 8 verification results remain a historical
baseline rather than newly measured Phase 9 results.

Detailed reporting architecture:

[Reporting Architecture](reporting.md)

---

**Current Milestone:** Phase 9

**Target Release:** v1.2.0

**Next Milestone:** GitHub Actions CI/CD Integration
