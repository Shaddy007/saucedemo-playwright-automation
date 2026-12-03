# Framework Architecture

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Automation |
| Application | https://www.saucedemo.com/ |
| Automation Tool | Playwright |
| Language | TypeScript |
| Runtime | Node.js |
| Architecture | Layered Page Object Model |
| Test Data | JSON and Faker.js |
| Reporting | Line, HTML, JSON and Allure |
| CI Provider | GitHub Actions |
| Public Hosting | GitHub Pages |
| Current Milestone | Phase 11 |
| Target Release | v1.4.0 |

## 2. Architecture Objectives

- Build maintainable and reusable test automation.
- Separate business scenarios from UI interactions.
- Centralize static and generated test data.
- Reuse business assertions and workflows.
- Maintain independent browser contexts.
- Support cross-browser regression.
- Preserve defect traceability.
- Provide professional execution reporting.
- Automate CI verification.
- Publish sanitized public reports.
- Maintain persistent execution history.

## 3. Architecture Principles

| Principle | Implementation |
|---|---|
| DRY | Shared data, assertions and workflows |
| Separation of Concerns | Dedicated framework layers |
| Single Responsibility | Focused classes and modules |
| Single Source of Truth | Centralized product dataset |
| Dependency Injection | Custom fixtures |
| Composition | Page Objects and reusable components |
| Fail-Fast | Explicit invalid-data errors |
| Test Isolation | Independent browser contexts |
| Type Safety | TypeScript and shared types |
| Reproducibility | Locked dependencies and CI |
| Least Privilege | Restricted workflow permissions |
| Data Minimization | Allowlisted public reporting |

## 4. Architecture Diagram

```mermaid
flowchart TD
    A[Local Execution or GitHub Actions] --> B[Playwright Test Runner]
    B --> C[Business Test Suites]
    C --> D[Custom Fixtures]
    C --> E[Assertions]
    C --> F[Business Workflows]
    C --> G[Test Data]
    D --> H[Page Objects]
    D --> I[Reusable Components]
    D --> J[Reporting Metadata]
    F --> H
    F --> I
    F --> E
    E --> G
    E --> K[Utilities]
    H --> L[SauceDemo Application]
    I --> L
    B --> M[Authentication Setup]
    M --> N[Storage State]
    N --> D
    B --> O[HTML Report]
    B --> P[Allure Raw Results]
    B --> Q[JSON Results]
    P --> R[Private Allure Report]
    P --> S[CI Quality Gate]
    Q --> S
    S --> T[Public Result Builder]
    T --> U[Public Allure Report]
    U --> V[GitHub Pages]
    R --> W[Private History]
    U --> X[Public History]
    W --> Y[Persistent History Artifact]
    X --> Y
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
|   |-- build-public-report.cjs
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
|   |-- pages-reporting.md
|
|-- allurerc.mjs
|-- allure.public.config.mjs
|-- playwright.config.ts
|-- tsconfig.json
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
```

Generated reports and authentication state are excluded from the permanent source structure.

## 6. Framework Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Tests | Business scenarios and scenario-specific assertions |
| Page Objects | Page locators and interactions |
| Components | Shared UI interactions |
| Fixtures | Test-scoped dependencies |
| Assertions | Reusable business validation |
| Workflows | Reusable business operations |
| Test Data | Static and generated inputs |
| Utilities | Calculations and formatting |
| Reporting | Execution metadata and report configuration |
| Scripts | Cleanup, verification and public report generation |
| CI | Automated regression and report preservation |
| Deployment | Public report publishing |
| Documentation | Architecture and traceability |

## 7. Page Object Model

| Page Object | Responsibility |
|---|---|
| LoginPage | Authentication and validation errors |
| InventoryPage | Product listing and sorting |
| ProductDetailsPage | Individual product details and cart actions |
| CartPage | Cart items and checkout navigation |
| CheckoutInformationPage | Customer information and form validation |
| CheckoutOverviewPage | Order details and financial information |
| CheckoutCompletePage | Order confirmation and Back Home navigation |

Total Page Objects: 7.

Page Objects encapsulate locators and UI interactions.

Business-specific validation is centralized in reusable assertion modules where applicable.

## 8. Locator Strategy

Preferred locator strategies:

- Stable data-test attributes.
- Accessible roles.
- Exact text matching.
- Context-specific filtering.
- Product-scoped locators.

Configuration:

```typescript
testIdAttribute: 'data-test'
```

Web-first assertions are preferred over fixed waiting periods.

Product-specific locator scoping reduces ambiguity.

## 9. Reusable Components

### Menu

File:

`components/Menu.ts`

Responsibilities:

- Open and close the navigation menu.
- Navigate to All Items.
- Access the About link.
- Reset application state.
- Perform logout.

### Shopping Cart

File:

`components/ShoppingCart.ts`

Responsibilities:

- Access the shopping cart link.
- Access the cart badge.
- Navigate to the shopping cart.

An empty cart badge is represented by an absent element rather than a displayed zero.

Total reusable components: 2.

## 10. Custom Fixtures

Source:

`fixtures/testFixtures.ts`

| Fixture | Responsibility |
|---|---|
| loginPage | Login Page Object |
| menu | Menu component |
| inventoryPage | Inventory Page Object |
| productDetailsPage | Product Details Page Object |
| shoppingCart | Shopping cart component |
| cartPage | Cart Page Object |
| checkoutInformationPage | Checkout Information Page Object |
| checkoutOverviewPage | Checkout Overview Page Object |
| checkoutCompletePage | Checkout Complete Page Object |
| customerData | Synthetic customer information |
| allureMetadata | Automatic reporting metadata |

Total custom fixtures: 11.

Fixtures provide reusable dependencies within independent test contexts.

## 11. Dependency Injection

ProductDetailsPage receives the existing ShoppingCart component.

```typescript
productDetailsPage: async ({ page, shoppingCart }, use) => {
  const productDetailsPage = new ProductDetailsPage(
    page,
    shoppingCart
  );

  await use(productDetailsPage);
},
```

The Page Object supports backward-compatible construction through a default component parameter.

Dependency injection improves dependency visibility and composition.

## 12. Static Test Data

### User Dataset

File:

`test-data/users.json`

Contains configured SauceDemo demonstration account information and authentication inputs.

### Product Dataset

File:

`test-data/products.json`

Contains expected product identifiers, names, descriptions, prices and image information.

### Product Catalog

| Product ID | Product | Price |
|---|---|---:|
| 4 | Sauce Labs Backpack | $29.99 |
| 0 | Sauce Labs Bike Light | $9.99 |
| 1 | Sauce Labs Bolt T-Shirt | $15.99 |
| 5 | Sauce Labs Fleece Jacket | $49.99 |
| 2 | Sauce Labs Onesie | $7.99 |
| 3 | Test.allTheThings() T-Shirt (Red) | $15.99 |

## 13. Centralized Product Data

File:

`test-data/productData.ts`

The module derives the shared Product type from the JSON dataset.

The readonly product array provides compile-time array mutation protection.

The getProductById function returns the matching product or throws a descriptive error when the identifier does not exist.

Readonly typing does not establish deep runtime immutability.

## 14. Dynamic Customer Data

File:

`test-data/customerFactory.ts`

Faker.js generates:

- First name.
- Last name.
- Postal code.

Optional overrides support negative checkout scenarios.

Postal codes remain strings to preserve leading zeroes.

Generated values are not guaranteed to be globally unique.

Generated customer information is attached to private test execution evidence.

## 15. Shared Assertion Layer

### Cart Assertions

File:

`assertions/cartAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyCartBadge() | Validate badge state |
| verifyCartPage() | Validate cart page |
| verifyCartItem() | Validate individual product |
| verifyCartContents() | Validate cart contents |

### Inventory Assertions

File:

`assertions/inventoryAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyInventoryPage() | Validate inventory page |
| verifyInventoryProductState() | Validate individual product button state |
| verifyInventoryProductStates() | Validate inventory product states |

### Checkout Assertions

File:

`assertions/checkoutAssertions.ts`

| Function | Responsibility |
|---|---|
| verifyCheckoutInformationPage() | Validate checkout form readiness |
| verifyCustomerInformation() | Validate customer inputs |
| verifyEmptyForm() | Validate empty form |
| verifyValidationError() | Validate checkout error |
| verifyCheckoutOverview() | Validate overview navigation and badge |
| verifyCheckoutOverviewPage() | Validate order summary readiness |
| verifyOverviewItems() | Validate overview products |
| verifyPaymentAndShipping() | Validate payment and shipping |
| verifySubtotal() | Validate subtotal |
| verifyTaxAndTotal() | Validate tax and total |
| verifyOrderCompletion() | Validate order confirmation |

Total shared assertion functions: 18.

## 16. Reusable Business Workflows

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

Total workflow functions: 4.

Reusable business workflows do not introduce dependencies between independent test scenarios.

## 17. Checkout Preparation Flow

```mermaid
flowchart TD
    A[Independent Test] --> B[Open Inventory]
    B --> C[Verify Initial Cart]
    C --> D[Add Selected Products]
    D --> E[Validate Product States]
    E --> F[Validate Cart Badge]
    F --> G[Open Shopping Cart]
    G --> H[Validate Cart Contents]
    H --> I[Open Checkout Information]
    I --> J[Fill Customer Information]
    J --> K[Scenario-Specific Validation]
```

## 18. Financial Calculation Strategy

File:

`utils/priceCalculator.ts`

The framework calculates expected monetary values using integer cents.

The current tax expectation is 8% for the selected SauceDemo dataset.

Example:

| Calculation | Value |
|---|---:|
| Backpack | $29.99 |
| Bike Light | $9.99 |
| Subtotal | $39.98 |
| Tax | $3.20 |
| Total | $43.18 |

Expected totals are calculated independently of application-displayed totals.

The current financial scenario dataset uses one unit per selected product.

## 19. Authentication Architecture

Setup file:

`tests/setup/auth.setup.ts`

Storage state:

`playwright/.auth/standard-user.json`

| Test Category | Strategy |
|---|---|
| Authentication tests | Fresh unauthenticated context |
| Standard business tests | Authenticated storage state |
| Known defect tests | Fresh context and problem_user login |

Storage state reduces repetitive authentication operations.

Independent tests retain isolated browser contexts.

Authentication state is excluded from source control.

## 20. Browser Projects

| Project | Responsibility |
|---|---|
| setup | Generate authentication state |
| chromium | Authentication and defect tests |
| firefox | Authentication and defect tests |
| webkit | Authentication and defect tests |
| chromium-authenticated | Authenticated business tests |
| firefox-authenticated | Authenticated business tests |
| webkit-authenticated | Authenticated business tests |

Total configured projects: 7.

Authenticated projects depend on successful setup execution.

## 21. Functional Coverage

| Module | Scenario IDs | Count |
|---|---|---:|
| Authentication | AUTH-001 to AUTH-008 | 8 |
| Inventory and Sorting | INV-001 to INV-007 | 7 |
| Product Details | PD-001 to PD-005 | 5 |
| Shopping Cart | CART-001 to CART-006 | 6 |
| Checkout Information | CI-001 to CI-006 | 6 |
| Checkout Overview and Completion | CO-001 to CO-006 | 6 |
| Menu and Navigation | MENU-001 to MENU-005 | 5 |
| Known Defect Detection | DEF-001 to DEF-002 | 2 |
| Total | | 45 |

All existing business scenario identifiers remain within the planned scope.

## 22. Test Tag Strategy

| Tag | Responsibility |
|---|---|
| @smoke | Selected critical functionality |
| @regression | Standard regression |
| @negative | Invalid inputs and authorization |
| @e2e | Complete purchase workflow |
| @defect | Known-defect detection |

The complete regression includes standard business scenarios and dedicated defect scenarios.

## 23. Known Defect Architecture

| Bug ID | Scenario | Description | Status |
|---|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images | Open |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart | Open |

Known defects retain their original correct business assertions.

Conditional expected failures are applied after prerequisite checks and evidence collection.

DEF-001 validates the observed all-catalog image mismatch signature.

DEF-002 validates the observed add-to-cart failure signature.

Expected failures are not normal passes.

An unexpected pass requires defect investigation.

## 24. Global Refactoring - Phase 8

Phase 8 introduced:

- Centralized product data.
- Shared Product type.
- Dedicated assertion modules.
- Reusable business workflows.
- Improved dependency injection.
- Shared currency formatting.
- Improved negative tagging.
- More specific defect signature validation.
- Reusable npm commands.
- Removal of starter example code.

The planned business scenario count remained 45.

Scenario preservation alone does not prove assertion-by-assertion equivalence.

## 25. Technical Issue - CART-005 Timeout

| Field | Details |
|---|---|
| Issue ID | TECH-PERF-001 |
| Scenario | CART-005 |
| Browser | Firefox |
| Original Timeout | 30 seconds |
| Updated Timeout | 60 seconds |

The scenario-specific timeout was selected:

```typescript
test.setTimeout(60_000);
```

The global timeout remained unchanged.

Resource contention was considered a possible contributing factor rather than a proven root cause.

The subsequent full Phase 8 regression reported 136 successful outcomes.

## 26. Reporting Architecture - Phase 9

| Reporter | Output |
|---|---|
| Line | Terminal |
| HTML | playwright-report/ |
| JSON | test-results/run-summary.json |
| Allure | allure-results/ |

The Allure CLI generates the private report in allure-report/.

The existing native Playwright HTML report remains available.

## 27. Automatic Allure Metadata

File:

`reporting/allureMetadata.ts`

Metadata includes:

- Epic.
- Feature.
- Story.
- Severity.
- Scenario identifier.
- Browser project.
- Known defect identifier.
- Known defect links.

An automatic fixture applies reporting metadata.

| Severity | Business Scenarios |
|---|---:|
| Blocker | 2 |
| Critical | 39 |
| Normal | 4 |

Test importance is distinct from application defect severity.

## 28. Reporting Utilities

| File | Responsibility |
|---|---|
| clean-allure.cjs | Clean generated private reporting directories |
| verify-allure.cjs | Verify complete local regression |
| verify-ci.cjs | Verify retry-aware CI regression |
| build-public-report.cjs | Construct sanitized public report |

The local verifier expects a full regression without retries.

The CI verifier distinguishes logical execution identities from individual retry attempts.

## 29. Continuous Integration - Phase 10

File:

`.github/workflows/playwright.yml`

Workflow:

`SauceDemo E2E CI`

Triggers:

- Push to main.
- Pull request targeting main.
- Manual execution.

| Setting | Value |
|---|---|
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| CI Workers | 1 |
| CI Retries | 2 |
| Regression Timeout | 45 minutes |

## 30. CI Quality Gate

The verifier validates:

- Expected business scenarios.
- Expected browser projects.
- Unique execution identities.
- Normal passes.
- Confirmed expected failures.
- Unexpected outcomes.
- Flaky results.
- Allure execution identities.
- Complete reporting metadata.
- Known defect labels.
- Global Playwright errors.

The CI quality gate rejects flaky and unexpected outcomes.

## 31. Concurrency Management

```yaml
concurrency:
  group: saucedemo-ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

The concurrency policy coordinates overlapping workflows.

TECH-CI-001 documented an observed cancellation.

Independent workflow execution resolved the overlapping-request situation.

## 32. NPM Scripts

| Command | Responsibility |
|---|---|
| npm test | Full regression |
| npm run test:list | Test discovery |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression testing |
| npm run test:negative | Negative testing |
| npm run test:defects | Known-defect testing |
| npm run test:e2e | E2E purchase workflow |
| npm run test:headed | Headed execution |
| npm run test:ui | Interactive execution |
| npm run report | Open HTML report |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency audit |
| npm run allure:clean | Clean generated Allure directories |
| npm run test:allure | Execute clean regression |
| npm run allure:generate | Generate private Allure report |
| npm run allure:open | Open private report |
| npm run allure:verify | Verify local results |
| npm run allure:report | Generate and open report |
| npm run ci:verify | Verify CI results |
| npm run report:public | Generate sanitized public report |

Total npm scripts: 20.

## 33. Technical Issue Register

| Issue ID | Issue | Resolution |
|---|---|---|
| TECH-INV-001 | Incomplete TypeScript file replacement | Restore complete file |
| TECH-PD-001 | Strict locator ambiguity | Context-specific validation |
| TECH-DEP-001 | Faker.js dependency vulnerability | Targeted dependency upgrade |
| TECH-GIT-001 | Missing evidence path | Stage existing source files |
| TECH-PERF-001 | CART-005 timeout | Scenario-specific timeout |
| TECH-REP-001 | TS2367 comparison error | Simplified severity mapping |
| TECH-CI-001 | Workflow cancellation | Independent execution |
| TECH-PAGES-001 | Missing public report files | Create and verify required files |

Technical issues are distinct from confirmed SauceDemo application defects.

## 34. Regression Acceptance Baseline

| Metric | Required Result |
|---|---:|
| Business Scenarios | 45 |
| Standard Functional Scenarios | 43 |
| Known Defect Scenarios | 2 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Total Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Confirmed Application Defects | 2 |
| Planned Scenario Coverage | 100% |

Planned scenario coverage does not mean complete application-wide coverage.

## 35. Historical Verification

| Milestone | Successful Outcomes | Unexpected Failures | Duration |
|---|---:|---:|---|
| Phase 7 Baseline | 136 | 0 | 2.6m |
| Phase 8 Initial Regression | 135 | 1 | 3.3m |
| Phase 8 Final Regression | 136 | 0 | 2.8m |

Phase 8 TypeScript validation completed without reported errors.

The Phase 8 dependency audit reported zero vulnerabilities at execution time.

Phase 9 and Phase 10 completion were confirmed by the project owner.

Their exact latest successful execution statistics were not independently recorded.

## 36. Security and Generated Files

Generated paths excluded from source control include:

- node_modules/
- playwright/.auth/
- playwright-report/
- test-results/
- allure-results/
- allure-report/
- allure-history.jsonl
- Environment files.

Checkout credentials are not persisted.

Report evidence requires security review before public exposure.

## 37. Architecture Trade-Offs

| Alternative | Decision |
|---|---|
| Duplicate helpers | Rejected |
| Oversized helper module | Rejected |
| Unnecessary BasePage inheritance | Rejected |
| Global shared browser contexts | Rejected |
| Dedicated assertions | Selected |
| Reusable workflows | Selected |
| Dependency injection | Selected |
| Automatic reporting metadata | Selected |
| Native HTML and Allure reporting | Selected |
| Retry-aware CI quality gate | Selected |

## 38. Documentation

| Document | Responsibility |
|---|---|
| README.md | Project overview and usage |
| docs/framework-architecture.md | Framework architecture |
| docs/test-coverage.md | Coverage and requirement traceability |
| docs/reporting.md | Reporting architecture |
| docs/ci-cd.md | CI architecture |
| docs/pages-reporting.md | Public reporting and history |
| docs/bug-reports/BUG-001.md | Product image defect |
| docs/bug-reports/BUG-002.md | Add-to-cart defect |

## 39. Version History

| Version | Milestone |
|---|---|
| v1.0.0 | Functional Automation Baseline |
| v1.1.0 | Global Framework Refactoring |
| v1.2.0 | Allure Reporting Integration |
| v1.3.0 | GitHub Actions CI/CD |
| v1.4.0 | GitHub Pages and Persistent Allure History |

The v1.4.0 tag requires final release verification.

## 40. Phase 11 - New Reporting Layer

| File | Responsibility |
|---|---|
| allure.public.config.mjs | Public report configuration |
| scripts/build-public-report.cjs | Public report builder |
| docs/pages-reporting.md | Public reporting documentation |

The existing functional tests, Page Objects, assertions, workflows and fixtures are preserved.

## 41. Private and Public Reporting Architecture

```mermaid
flowchart TD
    A[Playwright Regression] --> B[CI Quality Gate]
    B --> C[Private Allure Report]
    B --> D[Sanitized Public Results]
    C --> E[Restricted Artifacts]
    D --> F[Public Allure Report]
    F --> G[GitHub Pages]
    C --> H[Private History]
    F --> I[Public History]
    H --> J[Persistent History Artifact]
    I --> J
    J --> K[Subsequent CI Execution]
```

The public report is independently constructed from approved metadata.

Raw private attachments are not copied into the public deployment directory.

## 42. Persistent History Architecture

History files:

- allure-history.jsonl
- test-results/public-allure-history.jsonl

Artifact:

`allure-history-state-v1`

The workflow restores eligible previous main-branch history and saves updated private and public history files.

Requested retention is 90 days.

| History | Run 9 | Run 10 |
|---|---:|---:|
| Private | 1 | 2 |
| Public | 1 | 2 |

Cross-run restoration was verified.

## 43. Deployment Architecture

The workflow contains two jobs.

| Job | Responsibility |
|---|---|
| e2e | Regression, quality gate, reporting and artifacts |
| deploy | Public GitHub Pages deployment |

The deployment requires eligible main-branch execution and the publication variable.

The Pages deployment uses dedicated permissions.

Live report:

https://shaddy007.github.io/saucedemo-playwright-automation/

## 44. Phase 11 Architecture Decisions

| Alternative | Decision |
|---|---|
| Publish complete private report | Rejected |
| Copy raw attachments | Rejected |
| Allowlisted public result construction | Selected |
| Independent private and public histories | Selected |
| Duplicate regression workflow | Rejected |
| Extend existing CI workflow | Selected |
| Dedicated deployment job | Selected |
| Unrestricted deployment permissions | Rejected |
| Publication approval variable | Selected |
| Artifact-based history persistence | Selected |

## 45. Phase 11 Remote Verification

| Metric | Run 9 | Run 10 |
|---|---:|---:|
| Commit | 661b2c8 | 661b2c8 |
| Configured Executions | 136 | 136 |
| Normal Passes | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Flaky Tests | 0 | 0 |
| CI Duration | 6m 45s | 8m 21s |
| Artifacts | 7 | 8 |
| Quality Gate | Passed | Passed |
| Pages Deployment | Skipped | Success |

Run 10 verified public report deployment and previous history restoration.

## 46. Expected Failure Presentation

The public report preserves six failed application executions.

These correspond to two known application defects across three browsers.

Allure displays a Report failed banner.

The custom CI quality gate passes because the known failures match the configured expected-failure strategy.

The Allure percentage indicator must not be interpreted as the normal application pass rate.

Known defects remain visible and traceable.

## 47. Current Framework Metrics

| Metric | Count |
|---|---:|
| Business Scenarios | 45 |
| Business Test Suites | 8 |
| Page Objects | 7 |
| Custom Fixtures | 11 |
| Reusable Components | 2 |
| Shared Assertion Functions | 18 |
| Reusable Workflow Functions | 4 |
| Browser Engines | 3 |
| Configured Projects Including Setup | 7 |
| NPM Scripts | 20 |
| Reporters | 4 |
| Reporting Verification Utilities | 2 |
| Allure Configurations | 2 |
| CI Workflows | 1 |
| Workflow Jobs | 2 |
| Public Report Sites | 1 |
| Confirmed Application Defects | 2 |

## 48. Current Limitations

- SauceDemo availability is external.
- Planned coverage does not include every possible application behavior.
- Known defect signatures do not detect every possible defect.
- Successful execution does not establish long-term stability.
- Historical reporting depends on artifact availability.
- Public reports intentionally omit detailed private evidence.
- Public report data requires continued security review.
- Repository visibility remains private during this milestone.
- Unauthenticated live report access requires separate confirmation.
- Docker execution remains planned.

## 49. Remaining Roadmap

| Phase | Milestone |
|---|---|
| Phase 12 | Docker Integration |
| Phase 13 | Final Regression and Professional Documentation |
| Phase 14 | GitHub Portfolio Preparation |

---

**Current Milestone:** Phase 11

**Implementation:** Completed

**Remote CI Verification:** Passed

**Public Deployment:** Verified

**Persistent History:** Verified

**Automated Business Scenarios:** 45

**Configured Executions:** 136

**Confirmed Application Defects:** 2

**Target Release:** v1.4.0

**Next Milestone:** Docker Integration
