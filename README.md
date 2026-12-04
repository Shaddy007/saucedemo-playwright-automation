# SauceDemo E-commerce E2E Test Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-1.65.1-45ba4b)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6)
![Allure](https://img.shields.io/badge/Allure-Report%203-orange)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED)
![Scenarios](https://img.shields.io/badge/Business%20Scenarios-45-blue)
![Browsers](https://img.shields.io/badge/Browser%20Engines-3-green)
![GitHub Actions](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)

## 1. Project Overview

A scalable, maintainable and portfolio-ready end-to-end
test automation framework for the SauceDemo e-commerce
demonstration application.

The framework combines Playwright, TypeScript,
Page Object Model, reusable components, custom fixtures,
data-driven testing, cross-browser execution,
professional reporting, GitHub Actions and Docker.

Application under test:

https://www.saucedemo.com

## 2. Live Automation Report

[View Public Allure Report](https://shaddy007.github.io/saucedemo-playwright-automation/)

The public report contains sanitized execution
results and historical reporting information.

Private debugging evidence is excluded from the
public report preparation process.

Known application defects remain visible as failed
application executions in Allure.

A successful CI quality gate does not mean that
every application execution passed normally.

## 3. Project Objectives

- Automate critical e-commerce business workflows.
- Implement maintainable automation architecture.
- Validate positive and negative application behavior.
- Support reusable test data and automation components.
- Validate cross-browser application compatibility.
- Reduce repeated authentication operations.
- Detect and document application defects.
- Generate professional execution reports.
- Automate regression execution using GitHub Actions.
- Publish sanitized reports through GitHub Pages.
- Preserve reporting history across eligible CI runs.
- Support reproducible Docker-based execution.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation and test execution |
| TypeScript | Type-safe automation implementation |
| Node.js | JavaScript runtime |
| npm | Dependency and command management |
| JSON | Static test data management |
| Faker.js | Dynamic synthetic customer data |
| Page Object Model | Reusable page-level abstraction |
| Custom Fixtures | Dependency injection and test setup |
| Storage State | Authentication session reuse |
| Playwright HTML | Interactive execution report |
| Allure Report 3 | Business-oriented execution reporting |
| GitHub Actions | Continuous integration |
| GitHub Pages | Sanitized report publication |
| Docker | Containerized execution |
| Git | Version control |

## 5. Framework Features

### Automation Architecture

- Page Object Model.
- Reusable shopping cart and menu components.
- Custom Playwright fixtures.
- Shared assertion utilities.
- Reusable business workflows.
- Centralized test data access.
- Integer-based financial calculation utilities.
- Separation of test intent and implementation logic.

### Test Execution

- Positive testing.
- Negative testing.
- Smoke testing.
- Regression testing.
- End-to-end purchase testing.
- Cross-browser testing.
- Parallel execution support.
- Authentication state reuse.
- Conditional expected-failure detection.

### Reporting

- Playwright HTML reporting.
- JSON execution summaries.
- Allure raw execution results.
- Automatic business metadata.
- Browser project labels.
- Severity classification.
- Known defect traceability.
- Screenshots, traces and videos when configured.
- Private and sanitized public reports.
- Persistent CI reporting history.

### Infrastructure

- Automated GitHub Actions execution.
- Dependency caching.
- TypeScript validation.
- Automated regression acceptance checks.
- Workflow artifact preservation.
- Controlled GitHub Pages publication.
- Version-matched Docker images.
- Automated container lifecycle management.
- Docker evidence export.

## 6. Functional Test Coverage

| Module | Scenarios | Status |
|---|---:|---|
| Authentication | 8 | Automated |
| Inventory and Sorting | 7 | Automated |
| Product Details | 5 | Automated |
| Shopping Cart | 6 | Automated |
| Checkout Information | 6 | Automated |
| Checkout Overview and Completion | 6 | Automated |
| Menu and Navigation | 5 | Automated |
| Known Defect Detection | 2 | Automated |
| Total | 45 | Completed |

All 45 planned business scenarios are automated.

Planned scenario coverage: 100%.

This percentage represents the documented test
scope, not exhaustive coverage of every possible
application behavior.

## 7. Cross-Browser Execution

| Browser Engine | Business Executions |
|---|---:|
| Chromium | 45 |
| Firefox | 45 |
| WebKit | 45 |
| Total | 135 |

One additional authentication setup execution is
required for authenticated browser projects.

Execution calculation:

```text
45 scenarios x 3 browser engines = 135
Authentication setup = 1
Total configured executions = 136
```

## 8. Latest Verified Regression

Execution environment: Docker Linux container.

Execution date: December 4, 2026.

| Metric | Result |
|---|---:|
| Unique Business Scenarios | 45 |
| Browser Engines | 3 |
| Configured Executions | 136 |
| Total Execution Attempts | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Retried Tests | 0 |
| Flaky Tests | 0 |
| Raw Allure Result Files | 136 |
| Unique Allure Execution Identities | 136 |
| Complete Reporting Metadata | 136 |
| Global Playwright Errors | 0 |
| Regression Duration | 5.2 minutes |
| Container Exit Code | 0 |

CI quality gate: **PASSED**

Docker regression: **PASSED**

All 136 configured executions satisfied their
expected outcomes.

The six expected defect failures represent
two known application defects reproduced across
three browser engines.

The normal pass proportion, including setup,
is approximately 95.59%.

## 9. Known Application Defects

| Bug ID | Scenario | Description | Status |
|---|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images for problem user | Open |
| BUG-002 | DEF-002 | Bolt T-Shirt add-to-cart failure for problem user | Open |

Defect documentation:

- [BUG-001](docs/bug-reports/BUG-001.md)
- [BUG-002](docs/bug-reports/BUG-002.md)

Both defects are intentionally verified through
dedicated expected-failure scenarios.

The framework does not silently skip known defects.

Unexpected behavior changes require investigation.

## 10. Framework Architecture

```mermaid
flowchart TD
    A[Test Specifications] --> B[Custom Fixtures]
    A --> C[Shared Assertions]
    A --> D[Reusable Workflows]
    B --> E[Page Objects]
    B --> F[Reusable Components]
    D --> E
    D --> F
    G[JSON Test Data] --> A
    H[Faker Customer Data] --> B
    I[Financial Utilities] --> C
    E --> J[SauceDemo]
    F --> J
    A --> K[Playwright Reporters]
    K --> L[Playwright HTML]
    K --> M[JSON Summary]
    K --> N[Allure Results]
    M --> O[CI Quality Gate]
    N --> O
    N --> P[Private Allure Report]
    O --> Q[Sanitized Public Report]
    Q --> R[GitHub Pages]
```

## 11. Project Structure

```text
saucedemo-playwright-automation/
|
|-- .github/
|   `-- workflows/
|       `-- playwright.yml
|
|-- assertions/
|   |-- cartAssertions.ts
|   |-- checkoutAssertions.ts
|   `-- inventoryAssertions.ts
|
|-- components/
|   |-- Menu.ts
|   `-- ShoppingCart.ts
|
|-- fixtures/
|   `-- testFixtures.ts
|
|-- pages/
|   |-- LoginPage.ts
|   |-- InventoryPage.ts
|   |-- ProductDetailsPage.ts
|   |-- CartPage.ts
|   |-- CheckoutInformationPage.ts
|   |-- CheckoutOverviewPage.ts
|   `-- CheckoutCompletePage.ts
|
|-- reporting/
|   `-- allureMetadata.ts
|
|-- scripts/
|   |-- clean-allure.cjs
|   |-- verify-allure.cjs
|   |-- verify-ci.cjs
|   |-- build-public-report.cjs
|   `-- docker-regression.cjs
|
|-- test-data/
|   |-- users.json
|   |-- products.json
|   |-- productData.ts
|   `-- customerFactory.ts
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
|   `-- setup/
|       `-- auth.setup.ts
|
|-- utils/
|   `-- priceCalculator.ts
|
|-- workflows/
|   |-- cartWorkflow.ts
|   `-- checkoutWorkflow.ts
|
|-- docs/
|   |-- bug-reports/
|   |-- framework-architecture.md
|   |-- test-coverage.md
|   |-- reporting.md
|   |-- ci-cd.md
|   |-- pages-reporting.md
|   `-- docker.md
|
|-- .dockerignore
|-- .gitignore
|-- Dockerfile
|-- allure.public.config.mjs
|-- allurerc.mjs
|-- package.json
|-- package-lock.json
|-- playwright.config.ts
|-- tsconfig.json
`-- README.md
```

Generated files and runtime artifacts are omitted
from this source structure.

## 12. Prerequisites

For native local execution:

- Git.
- Node.js.
- npm.
- Internet access.
- Supported operating system.

The existing CI workflow uses Node.js 22.22.2.

For Docker execution:

- Docker Desktop or compatible Docker Engine.
- Linux container mode.
- Node.js and npm on the host.
- Internet access to required registries and SauceDemo.

## 13. Repository Setup

```bash
git clone https://github.com/Shaddy007/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
npm ci
```

Repository access is required while the repository
remains private.

Install the Playwright browser binaries:

```bash
npx playwright install
```

On supported Linux systems, required browser
dependencies can also be installed using:

```bash
npx playwright install --with-deps
```

## 14. Available Commands

| Command | Purpose |
|---|---|
| npm test | Complete native regression |
| npm run test:list | Discover configured executions |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression-tagged tests |
| npm run test:negative | Negative testing |
| npm run test:defects | Known defect detection |
| npm run test:e2e | End-to-end purchase testing |
| npm run test:headed | Headed execution |
| npm run test:ui | Playwright UI mode |
| npm run report | Open Playwright HTML report |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency security audit |
| npm run allure:clean | Clean generated Allure files |
| npm run test:allure | Execute tests with fresh Allure results |
| npm run allure:generate | Generate private Allure report |
| npm run allure:open | Open private Allure report |
| npm run allure:verify | Verify Allure execution results |
| npm run allure:report | Generate and open Allure report |
| npm run ci:verify | Validate CI acceptance criteria |
| npm run report:public | Generate sanitized public report |
| npm run docker:build | Build Docker image |
| npm run docker:test | Execute Docker regression |

Inspect the authoritative command definitions:

```bash
npm pkg get scripts
```

## 15. Native Test Execution

Complete regression:

```bash
npm test
```

Smoke testing:

```bash
npm run test:smoke
```

Negative testing:

```bash
npm run test:negative
```

Defect verification:

```bash
npm run test:defects
```

Single browser engine, including authenticated
and unauthenticated projects:

```bash
npx playwright test --project=chromium --project=chromium-authenticated
```

Single scenario:

```bash
npx playwright test --grep "AUTH-001"
```

Authentication setup may run as a dependency
when required by the selected projects.

## 16. Authentication Strategy

The framework uses Playwright storage state
to reduce repeated login operations.

The setup project authenticates the standard
demonstration user and creates:

```text
playwright/.auth/standard-user.json
```

Authenticated browser projects reuse this state.

Authentication and defect scenarios run in
separate projects without the shared authenticated
state.

The generated authentication file is excluded
from Git and the Docker build context.

## 17. Test Data Management

Static user and product data are maintained
in JSON files.

The centralized product data module provides
consistent access to product identifiers and
expected product information.

Faker.js generates synthetic customer information:

- First name.
- Last name.
- Postal code.

Financial calculations use integer-based cents
to reduce floating-point calculation issues.

The framework uses public demonstration accounts,
not real customer credentials.

## 18. Reporting Commands

Generate fresh execution results:

```bash
npm run test:allure
```

Verify the complete regression results:

```bash
npm run ci:verify
```

Generate and open the private Allure report:

```bash
npm run allure:report
```

Open the Playwright report:

```bash
npm run report
```

Generate the sanitized public report:

```bash
npm run report:public
```

Public site entry point:

```text
test-results/pages-site/index.html
```

Private reports may contain debugging evidence.

Do not publish private reports without an
appropriate review.

## 19. GitHub Actions CI/CD

The existing GitHub Actions workflow supports:

- Push events on main.
- Pull requests targeting main.
- Manual workflow execution.
- Dependency installation and caching.
- TypeScript compilation.
- Test discovery.
- Cross-browser regression.
- Automated CI acceptance checks.
- Private artifact generation.
- Persistent Allure history restoration.
- Sanitized public report preparation.
- Controlled GitHub Pages deployment.

Workflow:

[GitHub Actions](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml)

## 20. CI Quality Gate

The quality gate verifies:

- 45 unique business scenarios.
- 136 configured executions.
- 130 normal passes including setup.
- 6 expected defect failures.
- Zero unexpected outcomes.
- Zero flaky tests.
- Complete Allure execution identities.
- Required reporting metadata.
- Correct known-defect classification.
- No global Playwright errors.

Retry information is recorded.

A flaky recovery is not accepted as a clean
regression outcome.

## 21. GitHub Pages and Persistent History

Public report publication is controlled by the
repository variable:

```text
PUBLISH_PUBLIC_REPORT=true
```

The public report is reconstructed from approved
execution metadata rather than copying the complete
private report.

The workflow restores eligible previous history
artifacts before generating new reports.

Private and public history are stored separately.

Requested history artifact retention: 90 days.

History continuity depends on artifact availability.

The public report URL is:

https://shaddy007.github.io/saucedemo-playwright-automation/

## 22. Docker Integration

The framework uses an official Playwright Docker
image matching the locked package version.

Verified base image:

```text
mcr.microsoft.com/playwright:v1.65.1-noble
```

Local automation image:

```text
saucedemo-playwright-automation:local
```

### Verify Docker

```bash
docker --version
docker info --format '{{.OSType}}'
docker run --rm hello-world
```

Expected container platform: Linux.

### Build the Image

```bash
npm run docker:build
```

### Execute Docker Regression

```bash
npm run docker:test
```

The execution utility performs:

1. Docker environment verification.
2. Lockfile-based image version selection.
3. Docker image build.
4. Container creation.
5. TypeScript validation.
6. Test discovery.
7. Cross-browser regression.
8. CI quality gate verification.
9. Private Allure generation.
10. Sanitized public report generation.
11. Artifact export.
12. Container cleanup.

### Verified Docker Environment

| Component | Actual |
|---|---|
| Docker | 29.9.3 |
| Playwright | 1.65.1 |
| Container Node.js | v26.13.1 |
| Container npm | 11.20.0 |
| Operating System | Ubuntu 24.04 Noble |
| Platform | Linux x64 |
| Workers | 1 |
| Initial Image Build | 205.6 seconds |
| Cached Image Build | 3.2 seconds |
| Regression Duration | 5.2 minutes |

Final Docker result:

```text
Container exit code: 0
Artifact export: PASSED
Docker regression: PASSED
```

### Docker Evidence

```text
test-results/docker-evidence/
```

Each execution creates a separate timestamp-based
evidence directory.

Important evidence should be archived before
subsequent native Playwright runs clean
test-results.

Docker execution does not replace the existing
GitHub Actions runner architecture.

Docker-generated reports are not automatically
published to GitHub Pages.

## 23. Security Practices

- Exclude generated authentication storage state.
- Exclude node_modules and generated reports from Git.
- Exclude environment files and private keys.
- Install dependencies using the lockfile.
- Use npm dependency audits.
- Restrict the Docker build context.
- Execute the container as a non-root user.
- Separate private and public reports.
- Avoid publishing raw debugging attachments.
- Review repository contents before public release.

The current security controls reduce exposure but
do not establish complete security.

## 24. Professional Documentation

| Document | Purpose |
|---|---|
| [Framework Architecture](docs/framework-architecture.md) | Design and implementation architecture |
| [Test Coverage](docs/test-coverage.md) | Scenario-level requirement traceability |
| [Reporting Architecture](docs/reporting.md) | HTML, JSON and Allure reporting |
| [CI/CD Architecture](docs/ci-cd.md) | Automated execution and quality gates |
| [Pages Reporting](docs/pages-reporting.md) | Public reports and persistent history |
| [Docker Integration](docs/docker.md) | Containerized execution |
| [BUG-001](docs/bug-reports/BUG-001.md) | Inventory image defect |
| [BUG-002](docs/bug-reports/BUG-002.md) | Add-to-cart defect |

## 25. Development Roadmap

| Phase | Module | Status |
|---|---|---|
| 1 | Authentication | Completed |
| 2 | Inventory and Sorting | Completed |
| 3 | Product Details | Completed |
| 4 | Shopping Cart | Completed |
| 5 | Checkout Information | Completed |
| 6 | Checkout Overview and Completion | Completed |
| 7 | Menu, Navigation and Defect Detection | Completed |
| 8 | Global Framework Refactoring | Completed |
| 9 | Allure Reporting | Completed |
| 10 | GitHub Actions CI/CD | Completed |
| 11 | GitHub Pages and Persistent History | Completed |
| 12 | Docker Integration | Implementation Verified |
| 13 | Final Regression and Documentation | Pending |
| 14 | Portfolio Preparation and Final Release | Pending |

## 26. Release History

| Version | Milestone |
|---|---|
| v1.1.0 | Global framework refactoring |
| v1.2.0 | Allure reporting |
| v1.3.0 | GitHub Actions CI/CD |
| v1.4.0 | GitHub Pages and persistent history |
| v1.5.0 | Docker integration - target release |
| v2.0.0 | Final portfolio release - planned |

## 27. Project Limitations

- SauceDemo is an external demonstration application.
- The project does not automate real payment processing.
- Registration and full customer account management
  are outside the documented scope.
- Planned scenario coverage is not exhaustive coverage.
- Known application defects remain open.
- Browser and application updates may affect results.
- Docker execution depends on host resources.
- Container and remote CI Node.js versions differ.
- Docker image tags are not digest-pinned.
- Docker reporting history is independent of CI history.
- Public report sanitization is not a complete security audit.

## 28. Author and Repository

GitHub profile:

https://github.com/Shaddy007

Project repository:

https://github.com/Shaddy007/saucedemo-playwright-automation

---

**Latest Milestone:** Phase 12 - Docker Integration

**Local Implementation Verification:** PASSED

**Target Release:** v1.5.0

**Remote CI and Release Finalization:** Pending

**Next Milestone:** Phase 13 - Final Regression and Professional Documentation