# Framework Architecture

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Test Automation |
| Application | https://www.saucedemo.com/ |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Runtime | Node.js |
| Architecture | Layered Page Object Model |
| Test Data | JSON and Faker.js |
| Reporting | Line, HTML, JSON and Allure |
| CI Provider | GitHub Actions |
| Current Milestone | Phase 10 |
| Target Release | v1.3.0 |

## 2. Architecture Objectives

- Maintain scalable and reusable test automation.
- Separate business scenarios from UI interactions.
- Centralize reusable assertions and workflows.
- Maintain independent test execution.
- Improve type safety and maintainability.
- Support cross-browser regression.
- Preserve defect detection and evidence.
- Provide professional execution reporting.
- Automate continuous integration.
- Prepare the project for report delivery and containerization.

## 3. Architecture Principles

| Principle | Implementation |
|---|---|
| DRY | Shared assertions, data and workflows |
| Separation of Concerns | Dedicated framework layers |
| Single Responsibility | Focused classes and modules |
| Single Source of Truth | Centralized product data |
| Dependency Injection | Custom Playwright fixtures |
| Composition | Page Objects and UI components |
| Fail-Fast | Descriptive invalid-data errors |
| Test Isolation | Independent browser contexts |
| Type Safety | TypeScript and shared types |
| Reproducibility | Locked dependencies and CI |

## 4. Architecture Diagram

```mermaid
flowchart TD
    A[GitHub Actions / Local Execution] --> B[Playwright Test Runner]
    B --> C[Business Test Suites]
    C --> D[Custom Fixtures]
    C --> E[Assertion Layer]
    C --> F[Workflow Layer]
    C --> G[Test Data]
    D --> H[Page Objects]
    D --> I[Reusable Components]
    D --> J[Reporting Metadata]
    F --> H
    F --> I
    F --> E
    E --> H
    E --> I
    E --> G
    E --> K[Utilities]
    H --> L[SauceDemo Application]
    I --> L
    B --> M[Authentication Setup]
    M --> N[Storage State]
    N --> C
    B --> O[HTML Report]
    B --> P[Allure Results]
    B --> Q[JSON Results]
    P --> R[Allure Report]
    Q --> S[CI Quality Gate]
    P --> S
    S --> T[GitHub Actions Summary]
    O --> U[Workflow Artifacts]
    R --> U
```

## 5. Directory Structure

```text
saucedemo-playwright-automation/
|
|-- .github/
|   |-- workflows/
|       |-- playwright.yml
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
|-- reporting/
|   |-- allureMetadata.ts
|
|-- scripts/
|   |-- clean-allure.cjs
|   |-- verify-allure.cjs
|   |-- verify-ci.cjs
|
|-- test-data/
|   |-- users.json
|   |-- products.json
|   |-- productData.ts
|   |-- customerFactory.ts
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
|-- utils/
|   |-- priceCalculator.ts
|
|-- workflows/
|   |-- cartWorkflow.ts
|   |-- checkoutWorkflow.ts
|
|-- docs/
|   |-- bug-reports/
|   |   |-- BUG-001.md
|   |   |-- BUG-002.md
|   |-- framework-architecture.md
|   |-- test-coverage.md
|   |-- reporting.md
|   |-- ci-cd.md
|
|-- allurerc.mjs
|-- playwright.config.ts
|-- tsconfig.json
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
```

Generated reports, dependencies and authentication state are excluded from the permanent source structure.

## 6. Framework Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Tests | Business scenarios and scenario-specific validation |
| Page Objects | Page locators and interactions |
| Components | Shared interface interactions |
| Fixtures | Test-scoped dependencies |
| Assertions | Reusable business validation |
| Workflows | Reusable business actions |
| Test Data | Static expectations and generated inputs |
| Utilities | Calculations and formatting |
| Reporting | Labels, metadata and report configuration |
| Scripts | Cleanup and execution verification |
| CI | Automated regression and report retention |
| Documentation | Architecture, coverage and defect traceability |

## 7. Page Object Model

The framework contains seven Page Objects.

| Page Object | Responsibility |
|---|---|
| LoginPage | Authentication inputs, login and errors |
| InventoryPage | Product listing, sorting and product actions |
| ProductDetailsPage | Individual product information and actions |
| CartPage | Shopping cart products and checkout navigation |
| CheckoutInformationPage | Customer information and validation |
| CheckoutOverviewPage | Order summary, payment and financial information |
| CheckoutCompletePage | Order confirmation and Back Home navigation |

Page Objects encapsulate UI interactions.

Reusable business assertions remain in the dedicated assertion layer where applicable.

## 8. Locator Strategy

The framework uses Playwright locators.

Preferred strategies include:

- Stable data-test attributes through getByTestId().
- Accessible roles through getByRole().
- Exact text matching.
- Product-scoped locators.
- Context-specific locator filtering.

Configuration:

```typescript
testIdAttribute: 'data-test'
```

Product-scoped locators reduce ambiguity when multiple products are displayed on the same page.

Web-first assertions are preferred over fixed waiting periods.

## 9. Reusable Components

### Menu Component

File:

`components/Menu.ts`

Responsibilities:

- Open and close navigation menu.
- Navigate to All Items.
- Access the About link.
- Reset application state.
- Perform logout.

### Shopping Cart Component

File:

`components/ShoppingCart.ts`

Responsibilities:

- Access the shopping cart link.
- Access the cart badge.
- Navigate to the shopping cart page.

The empty cart badge is treated as an absent element rather than a displayed zero.

## 10. Custom Fixtures

Source file:

`fixtures/testFixtures.ts`

| Fixture | Responsibility |
|---|---|
| loginPage | Login Page Object |
| menu | Navigation component |
| inventoryPage | Inventory Page Object |
| productDetailsPage | Product Details Page Object |
| shoppingCart | Shopping cart component |
| cartPage | Cart Page Object |
| checkoutInformationPage | Checkout Information Page Object |
| checkoutOverviewPage | Checkout Overview Page Object |
| checkoutCompletePage | Checkout Complete Page Object |
| customerData | Synthetic customer information |
| allureMetadata | Automatic reporting metadata |

The framework contains eleven custom fixtures.

Fixtures provide reusable test-scoped dependencies.

Browser contexts remain isolated between independent tests.

## 11. Dependency Injection

ProductDetailsPage receives the existing test-scoped ShoppingCart instance.

```typescript
productDetailsPage: async ({ page, shoppingCart }, use) => {
  const productDetailsPage = new ProductDetailsPage(
    page,
    shoppingCart
  );

  await use(productDetailsPage);
},
```

The Page Object supports backward-compatible construction through its default component parameter.

Dependency injection improves composition and dependency visibility.

## 12. Test Data Management

### Static Credentials

File:

`test-data/users.json`

Stores the configured SauceDemo demonstration user credentials and authentication test inputs.

### Product Dataset

File:

`test-data/products.json`

Contains expected product information, including:

- Product identifiers.
- Product names.
- Descriptions.
- Prices.
- Inventory image paths.
- Product detail image test identifiers.

### Centralized Product Data

File:

`test-data/productData.ts`

```typescript
import productData from './products.json';

export type Product = (typeof productData.products)[number];

export const products: readonly Product[] =
  productData.products;

export function getProductById(productId: number): Product {
  const product = products.find(
    item => item.id === productId
  );

  if (!product) {
    throw new Error(
      `Product with ID ${productId} was not found`
    );
  }

  return product;
}
```

The Product type is derived from the existing JSON schema.

The readonly array provides compile-time array mutation protection, not deep runtime immutability.

## 13. Dynamic Customer Data

File:

`test-data/customerFactory.ts`

Faker.js generates synthetic checkout information.

Generated fields:

- First name.
- Last name.
- Postal code.

Optional overrides support negative checkout scenarios.

Generated customer information is attached to the relevant test execution for debugging.

The postal code remains a string to preserve leading zeroes.

Generated values are not guaranteed to be globally unique.

## 14. Shared Assertion Layer

### Cart Assertions

File:

`assertions/cartAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyCartBadge() | Validate badge state |
| verifyCartPage() | Validate cart readiness |
| verifyCartItem() | Validate individual cart product |
| verifyCartContents() | Validate expected cart contents |

### Inventory Assertions

File:

`assertions/inventoryAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyInventoryPage() | Validate inventory readiness |
| verifyInventoryProductState() | Validate product button state |
| verifyInventoryProductStates() | Validate complete inventory state |

### Checkout Assertions

File:

`assertions/checkoutAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyCheckoutInformationPage() | Validate checkout form readiness |
| verifyCustomerInformation() | Validate customer inputs |
| verifyEmptyForm() | Validate empty form state |
| verifyValidationError() | Validate checkout error |
| verifyCheckoutOverview() | Validate overview navigation and badge |
| verifyCheckoutOverviewPage() | Validate order summary readiness |
| verifyOverviewItems() | Validate order products |
| verifyPaymentAndShipping() | Validate payment and shipping information |
| verifySubtotal() | Validate subtotal |
| verifyTaxAndTotal() | Validate tax and final total |
| verifyOrderCompletion() | Validate successful order confirmation |

Total shared assertion functions: 18.

## 15. Reusable Business Workflows

### Cart Workflow

File:

`workflows/cartWorkflow.ts`

| Function | Responsibility |
|---|---|
| addProducts() | Add products and validate state transitions |
| prepareCheckoutCart() | Prepare and validate a populated cart |

### Checkout Workflow

File:

`workflows/checkoutWorkflow.ts`

| Function | Responsibility |
|---|---|
| openCheckoutInformation() | Navigate to checkout information |
| fillAndVerifyCustomer() | Enter and validate customer data |

Total reusable workflow functions: 4.

### Checkout Preparation Flow

```mermaid
flowchart TD
    A[Start Independent Test] --> B[Open Inventory]
    B --> C[Verify Initial Cart]
    C --> D[Add Selected Products]
    D --> E[Validate Product States]
    E --> F[Verify Cart Badge]
    F --> G[Open Shopping Cart]
    G --> H[Validate Cart Contents]
    H --> I[Open Checkout Information]
    I --> J[Fill Customer Information]
    J --> K[Execute Scenario-Specific Validation]
```

Reusable workflows do not create dependencies between independent business tests.

## 16. Financial Calculation Strategy

File:

`utils/priceCalculator.ts`

Reusable functions:

- toCents()
- formatCurrency()
- calculateOrderTotals()

The framework uses integer cents for expected monetary calculations.

The current calculation strategy uses the observed 8% tax rate for the selected SauceDemo dataset.

Example baseline:

| Calculation | Expected Value |
|---|---:|
| Backpack | $29.99 |
| Bike Light | $9.99 |
| Subtotal | $39.98 |
| Tax | $3.20 |
| Total | $43.18 |

The expected monetary values are calculated independently of the application's displayed totals.

The existing financial test dataset uses one unit per selected product.

## 17. Authentication Architecture

Setup file:

`tests/setup/auth.setup.ts`

Storage state:

`playwright/.auth/standard-user.json`

| Execution Category | Strategy |
|---|---|
| Authentication tests | Fresh unauthenticated context |
| Standard business tests | Authenticated storage state |
| Known defect tests | Fresh context and problem_user login |

Storage state reduces repetitive authentication operations for standard business scenarios.

Authentication state must not be committed to source control.

## 18. Browser Projects

The framework has seven configured projects.

| Project | Responsibility |
|---|---|
| setup | Generate authentication state |
| chromium | Authentication and defect tests |
| firefox | Authentication and defect tests |
| webkit | Authentication and defect tests |
| chromium-authenticated | Authenticated business tests |
| firefox-authenticated | Authenticated business tests |
| webkit-authenticated | Authenticated business tests |

Authenticated browser projects depend on successful authentication setup.

## 19. Functional Coverage

| Module | Scenarios |
|---|---:|
| Authentication | 8 |
| Inventory and Sorting | 7 |
| Product Details | 5 |
| Shopping Cart | 6 |
| Checkout Information | 6 |
| Checkout Overview and Completion | 6 |
| Menu and Navigation | 5 |
| Known Defect Detection | 2 |
| Total | 45 |

There are seven standard functional modules and a separate known-defect detection suite.

All scenario IDs remain part of the planned scope.

## 20. Test Tag Strategy

| Tag | Responsibility |
|---|---|
| @smoke | Selected critical business functionality |
| @regression | Standard functional regression |
| @negative | Invalid inputs and authorization scenarios |
| @e2e | Complete authenticated purchase workflow |
| @defect | Known-defect detection |

The full regression includes both standard functional and dedicated defect scenarios.

## 21. Known Defect Architecture

| Bug ID | Test ID | Description | Status |
|---|---|---|---|
| BUG-001 | DEF-001 | Incorrect product images | Open |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart | Open |

Dedicated tests preserve correct business expectations.

Conditional expected failures are applied after prerequisite checks and evidence collection.

DEF-001 uses the confirmed all-catalog mismatch signature:

```typescript
const knownDefectSignature =
  uniqueActualImages === 1 &&
  mismatchedImages.length === products.length;
```

The signature does not explicitly require a specific incorrect image filename.

DEF-002 compares observed button visibility, cart badge values and actual shopping cart contents.

An unexpected pass requires investigation.

Known defects are not skipped.

Expected failures must not be classified as correct application behavior.

## 22. Global Refactoring - Phase 8

Phase 8 introduced:

- Centralized product data.
- Shared Product type.
- Dedicated assertion modules.
- Reusable business workflows.
- Improved dependency injection.
- Shared currency formatting.
- Improved negative test tagging.
- More specific DEF-001 defect signature.
- Reusable npm commands.
- Removal of excluded starter code.

The planned scope remained 45 business scenarios.

Scenario preservation does not independently prove assertion-by-assertion equivalence.

## 23. Technical Issue - CART-005 Timeout

| Field | Details |
|---|---|
| Issue ID | TECH-PERF-001 |
| Scenario | CART-005 |
| Browser | Firefox |
| Original Timeout | 30 seconds |
| Updated Timeout | 60 seconds |
| Status | Verified in Phase 8 regression |

The initial refactored regression exceeded the test timeout during repeated shopping cart validation.

The reviewed trace did not identify an explicit application assertion mismatch.

A scenario-specific timeout was selected:

```typescript
test.setTimeout(60_000);
```

The global timeout remains unchanged.

Resource contention is a possible contributing factor, not a proven root cause.

The subsequent complete regression reported 136 successful outcomes.

## 24. Reporting Architecture - Phase 9

| Reporter | Responsibility |
|---|---|
| Line | Terminal feedback |
| HTML | Native Playwright report |
| JSON | Machine-readable execution results |
| Allure | Professional interactive reporting |

Generated outputs:

- playwright-report/
- test-results/run-summary.json
- allure-results/
- allure-report/
- allure-history.jsonl

The Allure adapter collects raw results.

The Allure CLI generates the interactive report.

Playwright HTML reporting remains available for native debugging.

## 25. Automatic Allure Metadata

File:

`reporting/allureMetadata.ts`

The metadata module extracts scenario identifiers and applies:

- Epic.
- Feature.
- Story.
- Severity.
- Browser project.
- Scenario identifier.
- Known defect identifier.
- Defect documentation links.

The reporting fixture applies metadata automatically.

```typescript
allureMetadata: [
  async ({}, use, testInfo) => {
    await applyAllureMetadata(testInfo);
    await use();
  },
  {
    auto: true,
  },
],
```

### Severity Mapping

| Severity | Business Scenarios |
|---|---:|
| Blocker | 2 |
| Critical | 39 |
| Normal | 4 |
| Total | 45 |

Blocker scenarios:

- AUTH-001
- CO-006

Normal scenarios:

- AUTH-008
- INV-003
- MENU-001
- MENU-003

The remaining business scenarios are Critical under the current policy.

Authentication setup is classified separately as Critical.

Test importance is distinct from defect severity.

## 26. Reporting Verification Utilities

| File | Responsibility |
|---|---|
| scripts/clean-allure.cjs | Remove generated Allure directories while preserving history |
| scripts/verify-allure.cjs | Verify complete local regression |
| scripts/verify-ci.cjs | Verify retry-aware CI executions |

The local Allure verifier expects the complete regression without retries.

The CI verifier validates exact scenario and browser identities and accommodates additional raw result files from retries.

Persistent history across independent CI runs is planned.

## 27. Continuous Integration - Phase 10

Workflow file:

`.github/workflows/playwright.yml`

Workflow name:

`SauceDemo E2E CI`

### Triggers

- Push to main.
- Pull requests targeting main.
- Manual workflow execution.

### CI Configuration

| Configuration | Value |
|---|---|
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| Workers | 1 |
| Retries | 2 |
| Job Timeout | 45 minutes |
| Artifact Retention | 14 days |

### Pipeline

```mermaid
flowchart TD
    A[Repository Event] --> B[Checkout]
    B --> C[Node.js Setup]
    C --> D[npm ci]
    D --> E[TypeScript Check]
    E --> F[Browser Installation]
    F --> G[Test Discovery]
    G --> H[Regression Execution]
    H --> I[CI Quality Gate]
    H --> J[Allure Report Generation]
    I --> K[Execution Summary]
    J --> L[Report Artifacts]
```

Remote verification is user-confirmed.

## 28. CI Quality Gate

The CI verifier checks:

- Expected scenario IDs.
- Expected browser projects.
- Missing executions.
- Duplicate Playwright execution identities.
- Normal passes.
- Expected defect failures.
- Unexpected outcomes.
- Flaky tests.
- Allure execution identities.
- Reporting metadata.
- Known defect labels.
- Global Playwright errors.

The CI quality gate rejects flaky outcomes.

## 29. Concurrency Management

```yaml
concurrency:
  group: saucedemo-ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

The configuration coordinates overlapping workflow requests.

TECH-CI-001 documented an observed concurrency cancellation.

The resolution was independent workflow execution without overlapping requests.

## 30. NPM Scripts

| Command | Responsibility |
|---|---|
| npm test | Full regression |
| npm run test:list | Discover tests |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression testing |
| npm run test:negative | Negative testing |
| npm run test:defects | Known-defect testing |
| npm run test:e2e | E2E purchase workflow |
| npm run test:headed | Headed execution |
| npm run test:ui | Interactive execution |
| npm run report | Playwright HTML report |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency audit |
| npm run allure:clean | Clean Allure directories |
| npm run test:allure | Clean full regression |
| npm run allure:generate | Generate Allure report |
| npm run allure:open | Open Allure report |
| npm run allure:verify | Local reporting verification |
| npm run allure:report | Generate and open report |
| npm run ci:verify | CI execution verification |

Total npm scripts: 19.

## 31. Technical Issue Register

| Issue ID | Issue | Resolution |
|---|---|---|
| TECH-INV-001 | Incomplete TypeScript file replacement | Restore complete file |
| TECH-PD-001 | Strict locator ambiguity | Context-specific validation |
| TECH-DEP-001 | Faker.js dependency vulnerability | Targeted dependency upgrade |
| TECH-GIT-001 | Missing evidence path | Stage existing source files |
| TECH-PERF-001 | CART-005 timeout | Test-specific timeout |
| TECH-REP-001 | TS2367 enum comparison | Simplified severity resolution |
| TECH-CI-001 | Workflow concurrency cancellation | Independent workflow execution |

These technical issues are separate from confirmed SauceDemo application defects.

## 32. Regression Acceptance Baseline

| Metric | Required Result |
|---|---:|
| Business Scenarios | 45 |
| Standard Functional Scenarios | 43 |
| Dedicated Defect Scenarios | 2 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Total Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Confirmed Application Defects | 2 |
| Planned Scenario Coverage | 100% |

## 33. Verification History

| Milestone | Successful Outcomes | Unexpected Failures | Duration |
|---|---:|---:|---|
| Phase 7 baseline | 136 | 0 | 2.6m |
| Phase 8 initial regression | 135 | 1 | 3.3m |
| Phase 8 final regression | 136 | 0 | 2.8m |

Phase 8 TypeScript compilation completed without reported errors.

The Phase 8 dependency audit reported zero vulnerabilities at the time of execution.

Phase 9 reporting verification and Phase 10 remote CI verification were confirmed by the project owner.

Exact Phase 9 and Phase 10 execution duration, detailed outcome statistics and latest dependency audit counts are not independently recorded.

## 34. Framework Metrics

| Metric | Current Count |
|---|---:|
| Business Scenarios | 45 |
| Business Test Suites | 8 |
| Page Objects | 7 |
| Custom Fixtures | 11 |
| Reusable Components | 2 |
| Shared Assertion Functions | 18 |
| Reusable Workflow Functions | 4 |
| Configured Browser and Setup Projects | 7 |
| Browser Engines | 3 |
| NPM Scripts | 19 |
| Reporters | 4 |
| Confirmed Application Defects | 2 |
| CI Workflows | 1 |

## 35. Security and Generated Files

The following generated paths are excluded from source control:

- node_modules/
- playwright/.auth/
- playwright-report/
- test-results/
- allure-results/
- allure-report/
- allure-history.jsonl
- Environment files.

CI uses read-only repository permissions.

Checkout credentials are not persisted.

Reports and evidence require review before public publication.

## 36. Architecture Trade-Offs

| Alternative | Decision |
|---|---|
| Duplicate helpers | Rejected |
| Assertions entirely inside Page Objects | Rejected |
| Single oversized helper module | Rejected |
| Unnecessary BasePage inheritance | Rejected |
| Global shared browser contexts | Rejected |
| Centralized assertions | Selected |
| Reusable workflows | Selected |
| Test-scoped dependency injection | Selected |
| Automatic reporting metadata | Selected |
| Native HTML plus Allure reports | Selected |
| Retry-aware CI quality gate | Selected |

## 37. Documentation

| Document | Responsibility |
|---|---|
| README.md | Project overview and usage |
| docs/framework-architecture.md | Framework architecture |
| docs/test-coverage.md | Functional coverage and traceability |
| docs/reporting.md | Reporting implementation |
| docs/ci-cd.md | CI workflow architecture |
| docs/bug-reports/BUG-001.md | Product image defect |
| docs/bug-reports/BUG-002.md | Add-to-cart defect |

## 38. Current Limitations

- SauceDemo availability is external to the framework.
- The planned scope does not cover every possible application behavior.
- Existing defect signatures do not detect every possible defect.
- Scenario counts alone do not prove assertion equivalence.
- A successful regression does not guarantee long-term stability.
- Phase 9 and Phase 10 detailed statistics were not independently reviewed.
- Persistent Allure CI history is planned.
- Public report publishing is planned.
- Docker execution is planned.

## 39. Version History

| Version | Milestone |
|---|---|
| v1.0.0 | Functional Automation Baseline |
| v1.1.0 | Global Framework Refactoring |
| v1.2.0 | Allure Reporting Integration |
| v1.3.0 | GitHub Actions CI/CD |

The v1.3.0 release tag requires final verification.

## 40. Remaining Roadmap

| Phase | Milestone |
|---|---|
| Phase 11 | GitHub Pages Report Publishing |
| Phase 12 | Docker Integration |
| Phase 13 | Final Regression and Documentation |
| Phase 14 | GitHub Portfolio Preparation |

---

**Current Milestone:** Phase 10

**Implementation Status:** Completed

**Remote CI Verification:** User-confirmed

**Automated Business Scenarios:** 45

**Configured Executions:** 136

**Confirmed Application Defects:** 2

**Target Release:** v1.3.0

**Next Milestone:** GitHub Pages Report Publishing
