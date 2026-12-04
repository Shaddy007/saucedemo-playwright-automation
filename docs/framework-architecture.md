# Framework Architecture

> Current release policy: Public repository and report access confirmed by repository owner. Phase 14 public-safe CI supersedes older remote private artifact and mixed-history descriptions. See [Publication Controls](portfolio-publication.md). Historical results below remain unchanged.

## 1. Overview

The SauceDemo E-commerce E2E Test Automation
Framework implements a layered and reusable
architecture using Playwright and TypeScript.

The architecture separates business scenarios,
application interactions, test data, assertions,
reporting and execution infrastructure.

| Field | Details |
|---|---|
| Application | SauceDemo |
| Automation Tool | Playwright |
| Language | TypeScript |
| Design Pattern | Page Object Model |
| Test Data | JSON and Faker.js |
| Browser Engines | Chromium, Firefox, WebKit |
| Business Scenarios | 45 |
| Configured Executions | 136 |
| Latest Milestone | Phase 12 |
| Target Release | v1.5.0 |

## 2. Architecture Objectives

- Maintain readable test specifications.
- Reduce duplicated implementation logic.
- Centralize application interaction details.
- Improve test data consistency.
- Provide reusable assertion utilities.
- Maintain independent test execution.
- Support cross-browser and parallel testing.
- Preserve defect detection and traceability.
- Support reporting and automated quality gates.
- Provide native and containerized execution.
- Simplify future framework maintenance.

## 3. High-Level Architecture

```mermaid
flowchart TD
    A[Test Specifications] --> B[Custom Fixtures]
    A --> C[Shared Assertions]
    A --> D[Business Workflows]
    A --> E[Static Test Data]
    B --> F[Page Objects]
    B --> G[Reusable Components]
    B --> H[Dynamic Customer Data]
    D --> F
    D --> G
    C --> F
    C --> G
    C --> I[Financial Utilities]
    F --> J[Application Under Test]
    G --> J
    A --> K[Playwright Reporters]
    K --> L[HTML Report]
    K --> M[JSON Summary]
    K --> N[Allure Results]
    M --> O[CI Quality Gate]
    N --> O
    N --> P[Private Allure]
    O --> Q[Sanitized Public Report]
```

## 4. Architectural Layers

| Layer | Responsibility |
|---|---|
| Test Layer | Business scenario definitions |
| Fixture Layer | Dependency injection and setup |
| Workflow Layer | Reusable business operations |
| Assertion Layer | Reusable verification logic |
| Page Object Layer | Page-specific interactions |
| Component Layer | Shared UI interactions |
| Data Layer | Static and dynamic test data |
| Utility Layer | Independent calculation logic |
| Reporting Layer | Execution metadata and reports |
| Infrastructure Layer | CI and Docker orchestration |
| Documentation Layer | Coverage and technical knowledge |

## 5. Dependency Direction

Test specifications depend on fixtures,
workflows, assertions and test data.

Page objects and components encapsulate
application interactions.

Utilities provide reusable logic independently
of test specifications.

Infrastructure consumes execution results and
does not implement business assertions.

Docker does not introduce a dependency from
business tests to container infrastructure.

## 6. Technology Stack

| Technology | Responsibility |
|---|---|
| Playwright | Browser automation |
| TypeScript | Type safety |
| Node.js | Runtime |
| JSON | Static test data |
| Faker.js | Synthetic customer data |
| Allure Report 3 | Execution reporting |
| GitHub Actions | Remote automation |
| GitHub Pages | Public report hosting |
| Docker | Isolated execution |
| Git | Version control |

## 7. Source Organization

```text
assertions/
components/
fixtures/
pages/
reporting/
scripts/
test-data/
tests/
utils/
workflows/
docs/
.github/workflows/
```

Each directory represents a distinct architectural
responsibility.

Generated reports and authentication files
are not source modules.

## 8. Page Object Model

The Page Object Model encapsulates page locators
and reusable interaction methods.

The framework contains seven page objects.

| Page Object | Responsibility |
|---|---|
| LoginPage | Authentication interactions |
| InventoryPage | Product listing and sorting |
| ProductDetailsPage | Product detail interactions |
| CartPage | Shopping cart interactions |
| CheckoutInformationPage | Customer information form |
| CheckoutOverviewPage | Order review and purchase |
| CheckoutCompletePage | Order confirmation |

Page objects prevent individual tests from
repeatedly defining the same application locators.

Business expectations remain visible through
test specifications and reusable assertions.

## 9. Reusable Components

Reusable components encapsulate application
elements shared by multiple pages.

| Component | Responsibility |
|---|---|
| ShoppingCart | Cart navigation and badge access |
| Menu | Burger menu and navigation actions |

Components reduce duplication across page objects,
fixtures and test scenarios.

They provide focused abstractions for shared
application behavior.

## 10. Locator Strategy

The framework prioritizes stable application
locators using SauceDemo data-test attributes.

Playwright is configured to recognize:

```typescript
testIdAttribute: 'data-test'
```

Accessible roles, text and other verified locators
may be used when appropriate.

Locator selection should reflect the actual
application implementation.

Unverified selectors and unnecessary fixed waits
should be avoided.

## 11. Custom Fixtures

Custom fixtures are defined in:

```text
fixtures/testFixtures.ts
```

The fixture architecture provides reusable
page objects, components, customer data and
automatic reporting metadata.

| Fixture Category | Count |
|---|---:|
| Page Objects | 7 |
| Reusable Components | 2 |
| Customer Data | 1 |
| Automatic Allure Metadata | 1 |
| Total Custom Fixtures | 11 |

Fixtures provide dependencies to tests through
Playwright's fixture lifecycle.

The automatic reporting fixture applies
execution metadata without requiring each test
to repeat the same reporting setup.

## 12. Authentication Architecture

Authentication setup is implemented in:

```text
tests/setup/auth.setup.ts
```

Generated storage state:

```text
playwright/.auth/standard-user.json
```

The standard user is authenticated once through
the setup project.

Authenticated browser projects depend on the
setup project and reuse the generated state.

Authentication and defect scenarios are executed
without the shared standard-user state.

## 13. Playwright Project Architecture

| Project | Purpose |
|---|---|
| setup | Standard-user authentication setup |
| chromium | Unauthenticated Chromium scenarios |
| firefox | Unauthenticated Firefox scenarios |
| webkit | Unauthenticated WebKit scenarios |
| chromium-authenticated | Authenticated Chromium scenarios |
| firefox-authenticated | Authenticated Firefox scenarios |
| webkit-authenticated | Authenticated WebKit scenarios |

Authentication and known-defect tests are
assigned to unauthenticated projects.

Other functional modules are assigned to
authenticated projects.

This avoids accidental execution of authentication
tests with an already authenticated context.

## 14. Authentication Dependency Flow

```mermaid
flowchart TD
    A[Setup Project] --> B[Standard User Login]
    B --> C[Generate Storage State]
    C --> D[Chromium Authenticated]
    C --> E[Firefox Authenticated]
    C --> F[WebKit Authenticated]
    G[Unauthenticated Tests] --> H[Chromium]
    G --> I[Firefox]
    G --> J[WebKit]
```

Generated storage state is excluded from Git
and Docker build inputs.

## 15. Static Test Data

Static test data is stored in:

```text
test-data/users.json
test-data/products.json
```

User data includes public SauceDemo demonstration
accounts and configured negative test inputs.

Product data provides expected product
identifiers, names, prices, descriptions and
image information.

This separates expected application data from
individual test implementations.

## 16. Centralized Product Data Access

```text
test-data/productData.ts
```

This module provides typed, reusable product
data access.

Tests can retrieve products by identifier instead
of repeatedly defining product information.

The centralized dataset helps maintain
consistency across inventory, cart, product
details and checkout scenarios.

## 17. Dynamic Customer Data

Dynamic customer information is generated by:

```text
test-data/customerFactory.ts
```

The factory uses Faker.js to generate:

- First name.
- Last name.
- Postal code.

The customer data fixture provides generated
data to relevant checkout tests.

Overrides support controlled negative
test inputs.

Generated customer data is synthetic and is
not sourced from real customer records.

## 18. Financial Calculation Utilities

```text
utils/priceCalculator.ts
```

The financial utility performs monetary
calculations using integer-based cents.

This reduces floating-point precision errors
during subtotal, tax and total verification.

The existing checkout validation uses the
configured SauceDemo tax expectation.

Financial expectations are calculated independently
from displayed application totals.

## 19. Shared Assertions

| File | Responsibility |
|---|---|
| assertions/cartAssertions.ts | Cart contents, quantities, prices and badge |
| assertions/inventoryAssertions.ts | Inventory state and product validation |
| assertions/checkoutAssertions.ts | Checkout forms, overview and completion |

Shared assertions reduce duplicated
verification logic while preserving explicit
business expectations.

Refactoring must not remove meaningful
validation from existing scenarios.

## 20. Reusable Workflows

| File | Responsibility |
|---|---|
| workflows/cartWorkflow.ts | Reusable cart preparation |
| workflows/checkoutWorkflow.ts | Reusable checkout operations |

Workflows combine multiple application actions
into reusable business operations.

They reduce repetitive preparation steps in
test specifications.

Tests remain responsible for scenario-specific
intent and expected outcomes.

## 21. Test Specification Organization

| Directory | Scenario Prefix |
|---|---|
| tests/auth | AUTH |
| tests/inventory | INV |
| tests/product-details | PD |
| tests/cart | CART |
| tests/checkout-information | CI |
| tests/checkout-overview | CO |
| tests/menu | MENU |
| tests/defects | DEF |
| tests/setup | Authentication setup |

Stable identifiers support traceability
between test implementations, documentation,
execution results and defect reports.

## 22. Business Scenario Coverage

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

Docker and reporting infrastructure do not
introduce additional business scenarios.

See [Test Coverage](test-coverage.md) for
complete scenario-level traceability.

## 23. Test Tagging Strategy

| Tag | Purpose |
|---|---|
| @smoke | Critical business behavior |
| @regression | Regression testing |
| @negative | Invalid and restricted behavior |
| @e2e | Complete purchase workflow |
| @defect | Dedicated known defect verification |

Tags support targeted execution.

A scenario can belong to multiple testing
categories.

The full regression includes all configured
business scenarios.

## 24. Cross-Browser Architecture

The same business scenarios are executed
across Chromium, Firefox and WebKit.

```text
45 x 3 = 135 business executions
135 + 1 setup = 136 total executions
```

This validates the documented application
behavior across three browser engines.

It does not establish exhaustive compatibility
across every operating system or browser version.

## 25. Parallel Execution and Isolation

The existing configuration enables full
parallel execution support.

Local worker allocation is determined by
the Playwright configuration and available
host resources.

CI mode uses one worker and two configured
retries.

Docker currently uses the same CI mode.

Authenticated tests reuse authentication
information while individual tests retain
isolated browser contexts.

## 26. Timeout and Retry Strategy

The framework uses Playwright's configured
test timeout and automatic waiting behavior.

CART-005 has a scenario-specific timeout:

```typescript
test.setTimeout(60_000);
```

This was introduced after an observed Firefox
execution timeout during Phase 8.

The framework avoids global timeout increases
for isolated test execution issues.

CI retries are configured separately from
local execution.

The CI verifier detects and rejects flaky
outcomes.

## 27. Known Defect Detection Architecture

| Scenario | Bug ID | Behavior |
|---|---|---|
| DEF-001 | BUG-001 | Incorrect inventory product images |
| DEF-002 | BUG-002 | Bolt T-Shirt cannot be added to cart |

Dedicated defect tests use conditional
expected-failure classification.

The expected failure is applied only when
the recognized defect behavior is observed.

Unexpected error signatures are not
automatically accepted as known defects.

The existing defect logic remains unchanged
through Docker integration.

## 28. Error Classification

| Category | Meaning |
|---|---|
| Normal Pass | Expected behavior verified |
| Expected Defect Failure | Recognized application defect reproduced |
| Unexpected Failure | Behavior outside accepted expectations |
| Flaky Outcome | Failure followed by a successful retry |
| Infrastructure Failure | Execution environment issue |

These categories must remain distinct in
execution summaries and portfolio reporting.

## 29. Reporting Architecture

The configured reporting system includes:

- Playwright line reporter.
- Playwright HTML reporter.
- Playwright JSON reporter.
- Allure Playwright reporter.

Allure metadata is applied through a reusable
automatic fixture.

The reporting layer supports private evidence
and sanitized public publication.

See [Reporting Architecture](reporting.md).

## 30. Automatic Allure Metadata

```text
reporting/allureMetadata.ts
```

Metadata includes:

- Business epic.
- Feature.
- Story.
- Scenario identifier.
- Browser project.
- Severity.
- Known defect identifier.
- Relevant defect documentation links.

The setup execution receives framework-specific
metadata.

Business metadata is applied consistently
across supported browser projects.

## 31. Reporting Severity Strategy

| Severity | Business Scenarios |
|---|---:|
| Blocker | 2 |
| Critical | 39 |
| Normal | 4 |
| Total | 45 |

The authentication setup is classified
separately.

Test severity expresses scenario importance.

It does not automatically determine the
severity of an application defect.

## 32. CI Quality Gate Architecture

```text
scripts/verify-ci.cjs
```

The verifier analyzes Playwright JSON results
and Allure execution records.

It verifies scenario coverage, expected
outcomes, execution identities and reporting
metadata.

The verifier also checks known-defect labels
and global Playwright errors.

Unexpected or inconsistent results produce
a failed verification outcome.

## 33. GitHub Actions Architecture

The workflow is defined in:

```text
.github/workflows/playwright.yml
```

It provisions the execution environment,
installs dependencies, executes regression,
validates acceptance criteria and preserves
reporting artifacts.

The publication job deploys approved
sanitized reports through GitHub Pages.

The existing workflow is preserved during
Phase 12.

See [CI/CD Architecture](ci-cd.md).

## 34. Public Reporting Architecture

The public report uses a separate configuration:

```text
allure.public.config.mjs
```

Public result preparation:

```text
scripts/build-public-report.cjs
```

The builder reconstructs approved metadata
from the Playwright execution summary.

Raw private execution attachments and
credentials are not copied into the
public result dataset.

A separate public history file preserves
eligible reporting history.

See [Pages Reporting](pages-reporting.md).

## 35. Docker Infrastructure Architecture

Docker adds an isolated Linux execution
environment without replacing the existing
functional automation architecture.

```mermaid
flowchart TD
    A[Host npm Commands] --> B[Docker Regression Utility]
    C[Package Lockfile] --> B
    B --> D[Version-Matched Playwright Image]
    D --> E[Framework Docker Image]
    E --> F[Linux Container]
    F --> G[Existing Playwright Framework]
    G --> H[Chromium]
    G --> I[Firefox]
    G --> J[WebKit]
    H --> K[Execution Results]
    I --> K
    J --> K
    K --> L[CI Quality Gate]
    K --> M[Private Reporting]
    L --> N[Public Reporting]
    M --> O[Artifact Export]
    N --> O
    O --> P[Host Evidence Directory]
```

## 36. Docker Implementation Files

| File | Responsibility |
|---|---|
| Dockerfile | Automation image definition |
| .dockerignore | Restricted build context |
| scripts/docker-regression.cjs | Build and execution orchestration |
| package.json | Docker command definitions |
| docs/docker.md | Container documentation |

The infrastructure layer manages execution
rather than application business logic.

## 37. Docker Version Compatibility

The Docker build utility reads the exact
Playwright package version from the lockfile.

Required matching packages:

- @playwright/test.
- playwright.
- playwright-core.

Verified base image:

```text
mcr.microsoft.com/playwright:v1.65.1-noble
```

The image contains matching browser binaries
and Linux system dependencies.

Application dependencies are installed using
npm ci.

## 38. Docker Runtime Configuration

| Setting | Value |
|---|---|
| Working Directory | /app |
| Runtime User | pwuser |
| CI Mode | true |
| Browser Path | /ms-playwright |
| Init Process | Enabled |
| IPC Mode | Host |
| Workers | 1 |
| Configured Retries | 2 |

The container runs the existing framework
configuration.

The verified container runtime was Node.js
v26.13.1 with npm 11.20.0.

This runtime differs from the existing
GitHub Actions Node.js version.

## 39. Container Execution Lifecycle

The Docker execution utility performs:

1. Verify Docker connectivity.
2. Verify Linux container mode.
3. Validate locked package versions.
4. Build or reuse the framework image.
5. Create a uniquely named container.
6. Execute TypeScript validation.
7. Discover configured tests.
8. Run complete regression.
9. Verify CI acceptance criteria.
10. Generate reports.
11. Export execution artifacts.
12. Remove or retain the container.

The container is retained when required
artifact export fails.

## 40. Docker Evidence Architecture

Container artifacts are exported to:

```text
test-results/docker-evidence/
```

Each execution receives a separate directory.

Exported artifacts include:

- Playwright HTML report.
- Allure raw results.
- Private Allure report.
- Private history.
- Playwright JSON summary.
- Sanitized public report.
- Public history.
- Container logs.
- Execution summary.

Generated authentication storage state is
not part of the configured export list.

Important evidence should be archived
before another native Playwright execution
cleans test-results.

## 41. Execution Environment Separation

| Environment | Purpose |
|---|---|
| Native Local | Development and debugging |
| Docker Local | Isolated Linux regression |
| GitHub Actions | Automated remote CI |

Docker execution does not automatically
restore or merge CI reporting history.

The GitHub Actions workflow has not been
migrated into the Docker image.

All environments share the same business
test implementation.

## 42. Security Boundaries

The framework excludes generated authentication
state, dependencies, environment files and
private evidence from source control as configured.

Docker uses an allowlisted build context
and a non-root runtime account.

Public reports are generated from approved
execution metadata.

These controls reduce exposure but do not
constitute a complete security guarantee.

Private evidence must be reviewed before
repository publication.

## 43. Refactoring Strategy

Phase 8 introduced shared assertion utilities,
centralized product data access and reusable
workflows.

The refactoring preserved the existing 45
business scenarios.

Infrastructure changes must not unnecessarily
modify stable business tests.

Future refactoring should include regression
verification and traceability review.

## 44. Architecture Decision Record

| Decision | Selected Approach |
|---|---|
| Page abstraction | Page Object Model |
| Shared UI elements | Reusable components |
| Dependency management | Custom fixtures |
| Static test data | JSON |
| Dynamic data | Faker.js |
| Authentication reuse | Storage state |
| Monetary validation | Integer-based cents |
| Shared business logic | Workflows |
| Shared verification | Assertion utilities |
| Execution reporting | HTML, JSON and Allure |
| Remote automation | GitHub Actions |
| Public publication | Sanitized Allure report |
| History retention | Eligible CI artifacts |
| Container image | Official Playwright image |
| Version selection | Package lockfile |
| Container runtime | Non-root user |
| Artifact export | Docker copy |
| Existing CI migration | Deferred |

## 45. Technical Issue History

| Issue | Description | Resolution |
|---|---|---|
| TECH-DEP-001 | Earlier Faker dependency vulnerability | Dependency upgrade and audit |
| TECH-PERF-001 | CART-005 Firefox timeout | Scenario-specific timeout |
| TECH-REP-001 | Allure severity enum compilation issue | Simplified severity resolution |
| TECH-CI-001 | Concurrent workflow cancellation | Independent workflow execution |
| TECH-PAGES-001 | Missing public reporting implementation files | Required files created |
| TECH-DOCKER-001 | Docker Engine initially inaccessible | Started Docker Desktop |

These are framework or environment issues,
not additional confirmed application defects.

## 46. Latest Architecture Verification

Verified Docker execution on December 4, 2026:

| Metric | Actual |
|---|---:|
| Unique Business Scenarios | 45 |
| Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Retried Tests | 0 |
| Flaky Tests | 0 |
| Complete Reporting Metadata | 136 |
| Container Exit Code | 0 |

TypeScript validation, test discovery,
CI quality gate, reporting and artifact
export all passed.

## 47. Architecture Limitations

- The external application may change.
- Planned scenario coverage is not exhaustive.
- Some browser-specific timing differences remain possible.
- The Docker image is version-pinned, not digest-pinned.
- Container and remote CI runtime versions differ.
- Docker execution currently uses one worker.
- Independent Docker runs do not share history.
- Docker evidence may be removed by native output cleanup.
- Public reporting controls require continued review.

## 48. Related Documentation

- [Test Coverage](test-coverage.md)
- [Reporting Architecture](reporting.md)
- [CI/CD Architecture](ci-cd.md)
- [Pages Reporting](pages-reporting.md)
- [Docker Integration](docker.md)
- [BUG-001](bug-reports/BUG-001.md)
- [BUG-002](bug-reports/BUG-002.md)

## 49. Current Milestone

Docker integration successfully reproduced
the existing regression acceptance baseline.

No business scenario was removed or replaced.

The existing framework architecture remains
compatible with native, containerized and
remote execution.

---

**Latest Milestone:** Phase 12

**Implementation Verification:** PASSED

**Target Release:** v1.5.0

**Remote CI and Release Finalization:** Pending

**Next Milestone:** Phase 13 - Final Regression and Professional Documentation
