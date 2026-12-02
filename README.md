# SauceDemo E-commerce E2E Test Automation

[![SauceDemo E2E CI](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml)

## Project Overview

A portfolio-oriented end-to-end test automation framework for the SauceDemo e-commerce application, developed using Playwright and TypeScript.

The framework demonstrates functional test automation, maintainable architecture, cross-browser testing, defect detection, professional reporting, and continuous integration.

**Application URL:** https://www.saucedemo.com/

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Type-safe programming |
| Node.js | JavaScript runtime |
| Faker.js | Dynamic synthetic test data |
| Allure Report 3 | Professional test reporting |
| JSON | Static test data and execution results |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | Continuous integration |

## Framework Features

- Page Object Model (POM)
- Reusable UI components
- Custom Playwright fixtures
- Dependency injection
- JSON data-driven testing
- Centralized product data management
- Reusable assertions
- Reusable business workflows
- Faker.js test data generation
- Authentication storage state
- Independent browser contexts
- Cross-browser testing
- Parallel local execution
- Smoke, regression, negative and E2E testing
- Dedicated known-defect detection
- Conditional expected failures
- Playwright HTML reporting
- Allure Report 3 integration
- JSON execution reporting
- Automatic reporting metadata
- Execution history configuration
- Automated CI quality gates
- Retry-aware outcome verification
- Flaky test detection
- Automated report artifact upload

## Framework Architecture

```mermaid
flowchart TD
    A[Playwright Test Runner] --> B[Business Test Suites]
    B --> C[Custom Fixtures]
    B --> D[Shared Assertions]
    B --> E[Business Workflows]
    B --> F[Test Data]
    C --> G[Page Objects]
    C --> H[Reusable Components]
    C --> I[Reporting Metadata]
    E --> G
    E --> H
    E --> D
    D --> G
    D --> H
    D --> F
    D --> J[Utilities]
    G --> K[SauceDemo Application]
    H --> K
    A --> L[HTML Report]
    A --> M[Allure Results]
    A --> N[JSON Results]
    M --> O[Allure Report]
    N --> P[CI Quality Gate]
    P --> Q[GitHub Actions Summary]
    L --> R[Report Artifacts]
    O --> R
```

## Project Structure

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
|   |-- inventory/
|   |-- product-details/
|   |-- cart/
|   |-- checkout-information/
|   |-- checkout-overview/
|   |-- menu/
|   |-- defects/
|   |-- setup/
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

Generated reports, dependencies and authentication state are excluded from the source structure.

## Test Coverage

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
| **Total** | **45** |

## Cross-Browser Coverage

| Browser Engine | Standard Project | Authenticated Project |
|---|---|---|
| Chromium | chromium | chromium-authenticated |
| Firefox | firefox | firefox-authenticated |
| WebKit | webkit | webkit-authenticated |

Authentication setup generates the storage state used by authenticated business projects.

Authentication and defect tests use fresh unauthenticated contexts.

## Regression Acceptance Baseline

| Metric | Expected Result |
|---|---:|
| Automated Business Scenarios | 45 |
| Standard Functional Scenarios | 43 |
| Known Defect Scenarios | 2 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Total Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Failures | 0 |
| Flaky Tests | 0 |
| Confirmed Application Defects | 2 |
| Planned Scenario Coverage | 100% |

Expected defect failures are not normal application passes.

The planned coverage percentage refers to the defined project scope, not every possible SauceDemo behavior.

## Verification History

| Milestone | Verification |
|---|---|
| Phase 7 | 136 successful outcomes in 2.6 minutes |
| Phase 8 | 136 successful outcomes in 2.8 minutes |
| Phase 8 TypeScript | No reported compilation errors |
| Phase 8 Dependency Audit | 0 reported vulnerabilities |
| Phase 9 Allure Reporting | User-confirmed |
| Phase 10 GitHub Actions | User-confirmed |

Phase 9 and Phase 10 detailed execution statistics are not independently recorded.

## Prerequisites

- Node.js 22.22.2
- npm
- Git
- Visual Studio Code or another code editor
- Internet access to SauceDemo
- Repository access

Allure Report 3 does not require a separate Java installation.

## Installation

Clone the repository:

```bash
git clone git@github.com:Shaddy007/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
```

Install locked dependencies:

```bash
npm ci
```

Install browser binaries:

```bash
npx playwright install
```

For a supported Linux environment requiring system dependencies:

```bash
npx playwright install --with-deps
```

## Test Execution Commands

| Command | Purpose |
|---|---|
| npm test | Full regression |
| npm run test:list | Discover tests |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression-tagged tests |
| npm run test:negative | Negative testing |
| npm run test:defects | Known-defect detection |
| npm run test:e2e | Complete authenticated purchase workflow |
| npm run test:headed | Visible browser execution |
| npm run test:ui | Interactive execution |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency security audit |

## Browser-Specific Execution

Execute Chromium authenticated tests:

```bash
npx playwright test --project=chromium-authenticated
```

Execute Firefox authenticated tests:

```bash
npx playwright test --project=firefox-authenticated
```

Execute WebKit authenticated tests:

```bash
npx playwright test --project=webkit-authenticated
```

Execute a specific scenario:

```bash
npx playwright test --grep CART-005
```

## Reporting Commands

| Command | Purpose |
|---|---|
| npm run report | Open Playwright HTML report |
| npm run allure:clean | Clean generated Allure directories |
| npm run test:allure | Execute regression with clean Allure results |
| npm run allure:generate | Generate Allure report |
| npm run allure:open | Open Allure report |
| npm run allure:report | Generate and open Allure report |
| npm run allure:verify | Verify full local regression results |
| npm run ci:verify | Execute retry-aware CI verification |

Recommended reporting workflow:

```bash
npm run typecheck
npm run test:allure
npm run allure:verify
npm run allure:generate
npm run allure:open
```

The local Allure verification utility expects the complete regression baseline without retries.

## Continuous Integration

GitHub Actions executes the configured cross-browser regression pipeline.

### Workflow Triggers

- Push to main.
- Pull requests targeting main.
- Manual workflow execution.

### CI Configuration

| Configuration | Value |
|---|---|
| Workflow | SauceDemo E2E CI |
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| Workers | 1 |
| Retries | 2 |
| Job Timeout | 45 minutes |
| Artifact Retention | 14 days |

### Pipeline Stages

1. Repository checkout.
2. Node.js setup.
3. Locked dependency installation.
4. TypeScript compilation.
5. Playwright browser installation.
6. Test discovery.
7. Cross-browser regression.
8. CI quality gate verification.
9. Allure report generation.
10. Report and evidence upload.
11. Workflow summary publication.

### CI Quality Gates

- All 45 business scenarios must be present.
- All 136 configured executions must be represented.
- Known defects must match the expected-failure strategy.
- Unexpected failures are rejected.
- Flaky outcomes are rejected.
- Missing Allure results are rejected.
- Missing reporting metadata is rejected.

### Workflow Artifacts

| Artifact | Contents |
|---|---|
| playwright-html-report | Playwright HTML report |
| allure-report | Generated Allure report |
| allure-raw-results | Raw Allure result files |
| allure-history | Current execution history |
| test-execution-evidence | JSON results and available debugging evidence |

[View GitHub Actions](https://github.com/Shaddy007/saucedemo-playwright-automation/actions)

## Known Application Defects

| Bug ID | Test ID | Description | Status |
|---|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images | Open |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart | Open |

Dedicated defect tests preserve the correct business assertions and use conditional expected failures.

An unexpected pass requires investigation because it may indicate a defect fix.

## Technical Issue History

| Issue ID | Description | Resolution |
|---|---|---|
| TECH-DEP-001 | Faker.js dependency vulnerability | Targeted dependency upgrade |
| TECH-PERF-001 | CART-005 execution timeout | Scenario-specific 60-second timeout |
| TECH-REP-001 | TypeScript TS2367 enum comparison | Simplified severity mapping |
| TECH-CI-001 | Workflow concurrency cancellation | Independent workflow execution |

These are framework or infrastructure issues, not additional confirmed application defects.

## Security

- Authentication storage state is excluded from Git.
- Generated reports are excluded from Git.
- CI uses read-only repository permissions.
- Checkout credentials are not persisted.
- Faker.js generates synthetic customer information.
- Public report publication requires evidence review.

## Documentation

- [Framework Architecture](docs/framework-architecture.md)
- [Test Coverage and Requirement Traceability](docs/test-coverage.md)
- [Reporting Architecture](docs/reporting.md)
- [CI/CD Architecture](docs/ci-cd.md)
- [BUG-001](docs/bug-reports/BUG-001.md)
- [BUG-002](docs/bug-reports/BUG-002.md)

## Version History

| Version | Milestone |
|---|---|
| v1.0.0 | Functional Automation Baseline |
| v1.1.0 | Framework Refactoring and Optimization |
| v1.2.0 | Allure Reporting Integration |
| v1.3.0 | GitHub Actions CI/CD |

The v1.3.0 tag is created after final release verification.

## Project Roadmap

- [x] Phase 1 - Authentication
- [x] Phase 2 - Inventory and Sorting
- [x] Phase 3 - Product Details
- [x] Phase 4 - Shopping Cart
- [x] Phase 5 - Checkout Information
- [x] Phase 6 - Checkout Overview and Completion
- [x] Phase 7 - Menu, Navigation and Defect Detection
- [x] Phase 8 - Global Framework Refactoring
- [x] Phase 9 - Allure Reporting Integration
- [x] Phase 10 - GitHub Actions CI/CD
- [ ] Phase 11 - GitHub Pages Report Publishing
- [ ] Phase 12 - Docker Integration
- [ ] Phase 13 - Final Regression and Documentation
- [ ] Phase 14 - GitHub Portfolio Preparation

## Current Limitations

- SauceDemo availability is an external dependency.
- Known application defects remain open.
- Persistent CI history restoration is not yet implemented.
- Public report publishing is planned.
- Docker execution is planned.
- A successful regression does not establish that the application is defect-free.

## Project Purpose

This project demonstrates practical software quality assurance, automation framework development, functional testing, defect investigation, professional reporting, and continuous integration skills.

SauceDemo is a public demonstration application. This repository is an independent educational and portfolio project.
