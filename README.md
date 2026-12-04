# SauceDemo E-commerce E2E Test Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-1.65.1-45ba4b) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6) ![Docker](https://img.shields.io/badge/Docker-enabled-2496ED) ![CI](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)

A portfolio-oriented UI automation framework validating the documented shopping journey at [SauceDemo](https://www.saucedemo.com).

**[Live sanitized Allure report](https://shaddy007.github.io/saucedemo-playwright-automation/)** | **[GitHub Actions](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml)**

Release status: Public repository and report access confirmed by repository owner. Target version: v2.0.0.

## Verified native regression
Run start (UTC): 2026-12-04T02:24:32.929Z

| Metric | Observed result |
|---|---:|
| Business scenarios | 45 |
| Browser engines | 3 |
| Configured executions | 136 |
| Execution attempts | 136 |
| Normal passes including setup | 130 |
| Expected defect failures | 6 |
| Unexpected outcomes | 0 |
| Retried executions | 0 |
| Flaky executions | 0 |
| Skipped executions | 0 |
| Global Playwright errors | 0 |
| Duration (seconds) | 197.2 |

45 planned business scenarios, 135 browser executions and one setup. The normal pass proportion is 95.59% including setup. All expected outcomes were satisfied; two open defects account for six expected failures. Coverage means documented scenario coverage, not exhaustive application coverage.

## Architecture and capabilities
- Seven page objects, reusable menu/cart components and eleven custom fixtures.
- JSON user/product data, centralized product access and Faker synthetic customer data.
- Shared assertions, reusable workflows, integer-cent price calculations, storage state and browser isolation.
- Chromium, Firefox and WebKit; native parallel execution and tagged suites.
- Playwright HTML/JSON and Allure 3, automatic metadata and conditional known-defect tests.
- CI acceptance verification, sanitized GitHub Pages report and persistent public history.
- Lockfile-matched Playwright Docker image, non-root runtime and local artifact export.

## Functional scope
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

## Architecture flow
```mermaid
flowchart TD
  A[Test specifications] --> B[Fixtures and workflows]
  A --> C[Shared assertions and data]
  B --> D[Page objects and components]
  D --> E[SauceDemo]
  A --> F[Playwright and Allure results]
  F --> G[CI quality gate]
  G --> H[Sanitized public report]
  H --> I[GitHub Pages]
  F --> J[Private local or Docker evidence]
```

## Quick start
Use the CI-supported Node.js version (22.22.2), npm and Git. Repository access is required until public release.
```bash
git clone https://github.com/Shaddy007/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
npm ci
npx playwright install
npm run typecheck
npm run test:allure
npm run ci:verify
npm run allure:report
```
For supported Linux hosts, use `npx playwright install --with-deps` when system dependencies are required.

## Commands
| Command | Purpose |
|---|---|
| npm test | Full native suite |
| npm run test:list | Discover executions |
| npm run test:smoke | Smoke suite |
| npm run test:negative | Negative suite |
| npm run test:e2e | Complete purchase suite |
| npm run test:defects | Known defects |
| npm run test:regression | Regression-tagged suite |
| npm run test:headed | Headed mode |
| npm run test:ui | Interactive mode |
| npm run report | Playwright HTML report |
| npm run typecheck | TypeScript validation |
| npm run audit:deps | Dependency audit |
| npm run allure:clean | Clear raw results and report |
| npm run test:allure | Full suite with fresh Allure results |
| npm run allure:generate | Private Allure report |
| npm run allure:open | Open Allure report |
| npm run allure:verify | Validate Allure results |
| npm run allure:report | Generate and open Allure |
| npm run ci:verify | Acceptance gate |
| npm run report:public | Sanitized public report |
| npm run docker:build | Build Docker image |
| npm run docker:test | Container regression and evidence export |

## Docker
Run Docker Desktop in Linux container mode, then:
```bash
npm run docker:build
npm run docker:test
```
The verified Phase 12 image was mcr.microsoft.com/playwright:v1.65.1-noble. The build reads the lockfile. Docker uses CI mode with one worker; native execution supports parallelism. Evidence is exported to test-results/docker-evidence/. Back it up outside test-results before subsequent native runs. Phase 12 Docker regression and remote CI both succeeded.

## Reporting and security
Private reports and raw evidence are local or exported from Docker, not public CI artifacts. The public-safe workflow publishes only approved aggregate information and sanitized Allure outputs; public history is stored separately. Public sanitization is not an exhaustive security audit. See the publication controls for the transition from legacy private CI artifacts.

## Reliability improvement
[TECH-PERF-002](docs/TECH-PERF-002.md) documents the observed CART-006 WebKit navigation synchronization issue and the verified mitigation, with all existing checks preserved.

## Known defects
- [BUG-001](docs/bug-reports/BUG-001.md): incorrect inventory images for problem_user.
- [BUG-002](docs/bug-reports/BUG-002.md): Bolt T-Shirt add-to-cart failure for problem_user.

## Documentation
- [Test Plan](docs/test-plan.md)
- [Requirements Traceability Matrix](docs/requirements-traceability-matrix.md)
- [Test Execution Summary](docs/test-execution-summary.md)
- [Defect Summary](docs/defect-summary.md)
- [TECH-PERF-002 Incident](docs/TECH-PERF-002.md)
- [Detailed Test Coverage](docs/test-coverage.md)
- [Architecture](docs/framework-architecture.md)
- [CI/CD](docs/ci-cd.md)
- [Reporting](docs/reporting.md)
- [Pages Reporting](docs/pages-reporting.md)
- [Docker Integration](docs/docker.md)
- [Public Release Controls](docs/portfolio-publication.md)

## Limitations
External demo application; no registration, real payments, account recovery, API, load, penetration or exhaustive device testing. Planned coverage does not imply a defect-free application. Docker and CI Node.js runtimes differ. Public history depends on available artifacts. See detailed documentation for trade-offs.

## Author
[GitHub profile](https://github.com/Shaddy007)
