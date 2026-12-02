# SauceDemo E-commerce E2E Test Automation

[![SauceDemo E2E CI](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml)

## Project Overview

A scalable and maintainable end-to-end test automation framework for the SauceDemo e-commerce application, developed using Playwright and TypeScript.

Application URL: https://www.saucedemo.com/

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Faker.js
- Allure Report 3
- Git and GitHub
- GitHub Actions

## Framework Features

- Page Object Model
- Reusable UI components
- Custom Playwright fixtures
- Dependency injection
- JSON data-driven testing
- Centralized test data management
- Reusable assertions
- Reusable business workflows
- Faker.js test data generation
- Authentication storage state
- Cross-browser testing
- Parallel execution
- Known defect detection
- Conditional expected failures
- Playwright HTML reporting
- Allure reporting
- JSON execution reporting
- Automated CI quality gates
- GitHub Actions integration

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

## Regression Baseline

| Metric | Expected Result |
|---|---:|
| Business Scenarios | 45 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Total Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Failures | 0 |
| Confirmed Application Defects | 2 |

These values represent the established regression acceptance baseline.

Expected defect failures are not normal application passes.

## Installation

Clone the repository:

```bash
git clone git@github.com:Shaddy007/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Test Execution

| Command | Purpose |
|---|---|
| npm test | Complete regression |
| npm run test:list | Discover tests |
| npm run test:smoke | Smoke testing |
| npm run test:regression | Regression-tagged tests |
| npm run test:negative | Negative testing |
| npm run test:defects | Known defect detection |
| npm run test:e2e | Complete purchase workflow |
| npm run test:headed | Headed execution |
| npm run test:ui | Interactive test execution |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency security audit |

## Reporting

Execute the complete regression with clean Allure results:

```bash
npm run test:allure
```

Verify reporting results:

```bash
npm run allure:verify
```

Open Playwright HTML report:

```bash
npm run report
```

Generate and open Allure report:

```bash
npm run allure:report
```

## Continuous Integration

GitHub Actions is configured to execute the complete cross-browser regression pipeline.

### Workflow Triggers

- Push to the main branch
- Pull requests targeting the main branch
- Manual workflow execution

### Pipeline Stages

1. Repository checkout
2. Node.js setup
3. Dependency installation
4. TypeScript compilation
5. Browser installation
6. Test discovery
7. Cross-browser regression
8. CI quality gate verification
9. Allure report generation
10. Report and evidence upload
11. Execution summary publication

### CI Verification

```bash
npm run ci:verify
```

### Workflow Artifacts

- Playwright HTML report
- Allure report
- Allure raw results
- Allure execution history
- Test execution evidence

[View GitHub Actions Workflows](https://github.com/Shaddy007/saucedemo-playwright-automation/actions)

## Known Application Defects

| Bug ID | Description | Status |
|---|---|---|
| BUG-001 | Incorrect inventory product images | Open |
| BUG-002 | Bolt T-Shirt cannot be added to cart | Open |

Both defects are tracked through dedicated automated scenarios using conditional expected failures.

## Documentation

- [Framework Architecture](docs/framework-architecture.md)
- [Test Coverage and Traceability](docs/test-coverage.md)
- [Reporting Architecture](docs/reporting.md)
- [CI/CD Architecture](docs/ci-cd.md)

### Bug Reports

- [BUG-001](docs/bug-reports/BUG-001.md)
- [BUG-002](docs/bug-reports/BUG-002.md)

## Version History

| Version | Milestone |
|---|---|
| v1.0.0 | Functional Automation Baseline |
| v1.1.0 | Framework Refactoring and Optimization |
| v1.2.0 | Allure Reporting Integration |
| v1.3.0 | GitHub Actions CI/CD - Target Release |

## Project Roadmap

- [x] Functional Test Automation
- [x] Framework Refactoring
- [x] Allure Reporting Integration
- [ ] GitHub Actions CI/CD Verification
- [ ] GitHub Pages Report Publishing
- [ ] Docker Integration
- [ ] Final Regression and Documentation
- [ ] Portfolio Preparation

## Project Purpose

This project demonstrates practical software quality assurance, test automation framework architecture, defect detection, professional reporting and continuous integration skills using a publicly accessible e-commerce demonstration application.
