# SauceDemo E-commerce E2E Test Automation

[![SauceDemo E2E CI](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml)
[![Live Allure Report](https://img.shields.io/badge/Allure-Live%20Report-blue)](https://shaddy007.github.io/saucedemo-playwright-automation/)
![Playwright](https://img.shields.io/badge/Playwright-Automation-green)
![TypeScript](https://img.shields.io/badge/TypeScript-Framework-blue)

## Project Overview

A portfolio-oriented end-to-end test automation framework for the SauceDemo e-commerce application, developed using Playwright and TypeScript.

The framework demonstrates functional automation, maintainable architecture, cross-browser testing, defect investigation, professional reporting, continuous integration and automated report publishing.

**Application:** https://www.saucedemo.com/

**Live Automation Report:** https://shaddy007.github.io/saucedemo-playwright-automation/

**Release Milestone:** v1.4.0

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Type-safe programming |
| Node.js | JavaScript runtime |
| Faker.js | Dynamic synthetic test data |
| Allure Report 3 | Professional reporting |
| JSON | Static test data and execution results |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | Continuous integration |
| GitHub Pages | Automated report hosting |

## Framework Features

- Page Object Model (POM)
- Reusable UI components
- Custom Playwright fixtures
- Dependency injection
- JSON data-driven testing
- Centralized product data management
- Reusable business assertions
- Reusable business workflows
- Faker.js customer data generation
- Authentication storage state
- Independent browser contexts
- Cross-browser testing
- Parallel local execution
- Smoke testing
- Regression testing
- Negative testing
- End-to-end purchase testing
- Dedicated known-defect detection
- Conditional expected failures
- Playwright HTML reporting
- JSON execution reporting
- Allure Report 3 integration
- Automatic reporting metadata
- Retry-aware CI quality gates
- Flaky test detection
- Automated artifact preservation
- Sanitized public report generation
- Persistent private and public Allure history
- Automated GitHub Pages deployment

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
    D --> F
    D --> J[Utilities]
    G --> K[SauceDemo Application]
    H --> K
    A --> L[HTML Report]
    A --> M[Allure Raw Results]
    A --> N[JSON Results]
    M --> O[Private Allure Report]
    N --> P[CI Quality Gate]
    M --> P
    P --> Q[Sanitized Public Results]
    Q --> R[Public Allure Report]
    R --> S[GitHub Pages]
    O --> T[Private History]
    R --> U[Public History]
    T --> V[Persistent History Artifact]
    U --> V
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

Generated reports, dependencies and authentication state are excluded from the source structure.

## Functional Test Coverage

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

The project covers 100% of its defined scenario scope, not every possible application behavior.

## Browser Coverage

| Browser Engine | Standard Project | Authenticated Project |
|---|---|---|
| Chromium | chromium | chromium-authenticated |
| Firefox | firefox | firefox-authenticated |
| WebKit | webkit | webkit-authenticated |

The setup project generates authentication storage state for standard authenticated business scenarios.

Authentication and known-defect tests use fresh unauthenticated browser contexts.

## Verified Regression Results

The following results were verified during Phase 11 remote CI execution.

| Metric | Result |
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
| Retried Tests | 0 |
| Flaky Tests | 0 |
| Confirmed Application Defects | 2 |

**CI Quality Gate: PASSED**

Known defect failures are expected outcomes, not normal application passes.

## Historical Verification

| Milestone | Verification |
|---|---|
| Phase 7 | 136 successful outcomes in 2.6 minutes |
| Phase 8 | 136 successful outcomes in 2.8 minutes |
| Phase 8 TypeScript | No reported compilation errors |
| Phase 8 Dependency Audit | 0 reported vulnerabilities at execution time |
| Phase 9 Allure Reporting | User-confirmed |
| Phase 10 GitHub Actions | User-confirmed |
| Phase 11 CI and Pages Deployment | Verified through execution evidence |

## Prerequisites

- Node.js 22.22.2
- npm
- Git
- Visual Studio Code or another code editor
- Internet access to SauceDemo
- Repository access

Allure Report 3 uses the Node.js toolchain and does not require a separate Java installation.

## Installation

Clone the repository using authorized repository access:

```bash
git clone git@github.com:Shaddy007/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
```

Install locked dependencies:

```bash
npm ci
```

Install Playwright browser binaries:

```bash
npx playwright install
```

On a supported Linux environment requiring browser system dependencies:

```bash
npx playwright install --with-deps
```

## Test Execution Commands

| Command | Purpose |
|---|---|
| npm test | Complete regression |
| npm run test:list | Discover configured tests |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression-tagged tests |
| npm run test:negative | Negative testing |
| npm run test:defects | Known-defect testing |
| npm run test:e2e | End-to-end purchase workflow |
| npm run test:headed | Visible browser execution |
| npm run test:ui | Interactive test execution |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency security audit |

## Browser-Specific Execution

```bash
npx playwright test --project=chromium-authenticated
```

```bash
npx playwright test --project=firefox-authenticated
```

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
| npm run allure:generate | Generate private Allure report |
| npm run allure:open | Open private Allure report |
| npm run allure:report | Generate and open private report |
| npm run allure:verify | Verify complete local regression |
| npm run ci:verify | Execute retry-aware CI verification |
| npm run report:public | Generate sanitized public report |

Recommended complete reporting workflow:

```bash
npm run typecheck
npm run test:allure
npm run allure:verify
npm run ci:verify
npm run allure:generate
npm run report:public
```

Open the generated private Allure report:

```bash
npm run allure:open
```

Open the public report on Windows PowerShell:

```powershell
Start-Process (Resolve-Path "test-results/pages-site/index.html").Path
```

Generate history from independent test executions rather than repeatedly processing the same results.

## Continuous Integration

Workflow:

`.github/workflows/playwright.yml`

### Workflow Triggers

- Push to main.
- Pull requests targeting main.
- Manual workflow execution.

### Execution Configuration

| Configuration | Value |
|---|---|
| Workflow Name | SauceDemo E2E CI |
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| CI Workers | 1 |
| CI Retries | 2 |
| Regression Job Timeout | 45 minutes |
| Deployment Job Timeout | 10 minutes |
| Standard Artifact Retention | 14 days |
| Requested History Retention | 90 days |

### Pipeline Architecture

```mermaid
flowchart TD
    A[GitHub Trigger] --> B[Install Locked Dependencies]
    B --> C[TypeScript Validation]
    C --> D[Install Browsers]
    D --> E[Test Discovery]
    E --> F[Cross-Browser Regression]
    F --> G[CI Quality Gate]
    G --> H[Restore Previous History]
    H --> I[Private Allure Report]
    I --> J[Private Artifacts]
    I --> K[Sanitized Public Report]
    K --> L[Save Persistent History]
    K --> M[Public Report Preview]
    L --> N[Publication Conditions]
    N --> O[GitHub Pages Deployment]
```

### CI Quality Gates

- All 45 business scenario identifiers must be present.
- All 136 configured execution identities must be represented.
- Standard functional scenarios must pass.
- Known defects must match the expected-failure strategy.
- Unexpected outcomes are rejected.
- Flaky outcomes are rejected.
- Missing reporting metadata is rejected.
- Incorrect defect labels are rejected.
- Global Playwright execution errors are rejected.

[View GitHub Actions](https://github.com/Shaddy007/saucedemo-playwright-automation/actions)

## Live Automation Report

[Open Public Allure Report](https://shaddy007.github.io/saucedemo-playwright-automation/)

The public report is generated from approved execution metadata instead of publishing the complete private Allure report.

Published information includes:

- Scenario identifiers and approved descriptions.
- Browser projects.
- Final execution status.
- Execution duration.
- Test severity labels.
- Known defect identifiers.
- Historical execution information.
- Selected build metadata.

### Expected Failure Interpretation

The public Allure report retains six failed test executions corresponding to two known application defects across three browsers.

Allure displays a Report failed banner because these executions preserve their failed status.

The GitHub Actions quality gate passes because the six observed failures match the configured expected-failure strategy.

The Allure percentage indicator must not be interpreted as the normal application pass rate.

The framework does not artificially convert known application failures into normal passed results.

## Persistent Allure History

Private and public reporting histories are maintained independently.

| History | Run 9 | Run 10 |
|---|---:|---:|
| Private | 1 | 2 |
| Public | 1 | 2 |

History restoration and accumulation were successfully verified.

History is stored using a GitHub Actions artifact with a requested retention of 90 days.

Continuity depends on artifact availability and repository retention policies.

## Remote Deployment Evidence

| Metric | Run 9 | Run 10 |
|---|---:|---:|
| Commit | 661b2c8 | 661b2c8 |
| Workflow Status | Success | Success |
| Executions | 136 | 136 |
| Normal Passes | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Flaky Tests | 0 | 0 |
| Duration | 6m 45s | 8m 21s |
| Artifacts | 7 | 8 |
| Pages Deployment | Skipped | Success |

Run 10 verified report deployment and previous history restoration.

## Workflow Artifacts

| Artifact | Purpose |
|---|---|
| playwright-html-report | Native Playwright HTML report |
| allure-report | Complete private Allure report |
| allure-raw-results | Raw Allure results and attachments |
| allure-history | Private execution history |
| test-execution-evidence | JSON results and available debugging evidence |
| public-allure-report-preview | Public report preview |
| allure-history-state-v1 | Persistent private and public history |
| github-pages-N | Pages deployment package with attempt suffix |

## Known Application Defects

| Bug ID | Test ID | Description | Status |
|---|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images | Open |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart | Open |

Dedicated defect tests preserve correct business assertions and conditional expected failures.

An unexpected pass requires investigation because it may indicate that the application defect was fixed.

## Technical Issue History

| Issue ID | Description | Resolution |
|---|---|---|
| TECH-DEP-001 | Faker.js dependency vulnerability | Targeted dependency upgrade |
| TECH-PERF-001 | CART-005 execution timeout | Scenario-specific 60-second timeout |
| TECH-REP-001 | TypeScript TS2367 comparison error | Simplified severity mapping |
| TECH-CI-001 | Workflow concurrency cancellation | Independent workflow execution |
| TECH-PAGES-001 | Missing public report implementation files | Created and verified required files |

These framework and infrastructure issues are distinct from confirmed application defects.

## Reporting Security

- Authentication state is excluded from source control.
- Generated reports are excluded from source control.
- Repository checkout credentials are not persisted.
- Public results use approved metadata.
- Raw credentials and customer inputs are not copied by the public result builder.
- Screenshots, videos, traces and raw attachments are excluded from the public report.
- Deployment-specific permissions are restricted to the deployment job.
- Public deployment requires the PUBLISH_PUBLIC_REPORT variable.
- Complete debugging evidence remains restricted while the repository is private.
- Report and repository exposure require security review before changing repository visibility.

## Framework Metrics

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
| Allure Configurations | 2 |
| CI Workflows | 1 |
| Workflow Jobs | 2 |
| Public Report Sites | 1 |
| Confirmed Application Defects | 2 |

## Documentation

- [Framework Architecture](docs/framework-architecture.md)
- [Test Coverage and Requirement Traceability](docs/test-coverage.md)
- [Reporting Architecture](docs/reporting.md)
- [CI/CD Architecture](docs/ci-cd.md)
- [GitHub Pages and Persistent Allure Reporting](docs/pages-reporting.md)
- [BUG-001](docs/bug-reports/BUG-001.md)
- [BUG-002](docs/bug-reports/BUG-002.md)

## Version History

| Version | Milestone |
|---|---|
| v1.0.0 | Functional Automation Baseline |
| v1.1.0 | Framework Refactoring and Optimization |
| v1.2.0 | Allure Reporting Integration |
| v1.3.0 | GitHub Actions CI/CD |
| v1.4.0 | GitHub Pages and Persistent Allure History |

The v1.4.0 tag is created after final release verification.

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
- [x] Phase 11 - GitHub Pages Report Publishing
- [ ] Phase 12 - Docker Integration
- [ ] Phase 13 - Final Regression and Documentation
- [ ] Phase 14 - GitHub Portfolio Preparation

## Current Limitations

- SauceDemo availability is an external dependency.
- Known application defects remain open.
- Historical continuity depends on artifact availability.
- The public report includes eligible successful CI executions rather than every failed workflow.
- The public report intentionally excludes detailed debugging evidence.
- Docker-based execution is planned.
- The repository remains private during this milestone.
- Live report rendering was observed; unauthenticated access requires separate confirmation.
- A successful regression does not establish complete application quality.

## Project Purpose

This independent educational and portfolio project demonstrates practical software quality assurance, automation engineering, functional testing, defect detection, professional reporting, continuous integration and automated report publishing.

SauceDemo is a public demonstration application.
