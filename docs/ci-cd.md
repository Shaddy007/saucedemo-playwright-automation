# Continuous Integration and Delivery Architecture

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Test Automation |
| Automation Framework | Playwright |
| Programming Language | TypeScript |
| CI Provider | GitHub Actions |
| Workflow Name | SauceDemo E2E CI |
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| Current Milestone | Phase 10 |
| Target Release | v1.3.0 |
| Implementation Status | Completed |
| Remote Verification | User-confirmed |

## 2. Objectives

- Automate cross-browser regression execution.
- Detect invalid TypeScript code before execution.
- Ensure reproducible dependency installation.
- Preserve authentication and test isolation.
- Detect unexpected failures and flaky tests.
- Maintain known application defect traceability.
- Generate professional test execution reports.
- Preserve screenshots, videos and traces when available.
- Publish meaningful CI execution summaries.
- Prepare the framework for automated report delivery.

## 3. Workflow Configuration

Source file:

`.github/workflows/playwright.yml`

Workflow name:

`SauceDemo E2E CI`

The original Playwright starter workflow has been replaced with a dedicated continuous integration pipeline.

## 4. Workflow Triggers

| Trigger | Responsibility |
|---|---|
| Push to main | Validate committed changes |
| Pull request targeting main | Validate proposed changes |
| workflow_dispatch | Execute regression manually |

Automatic push and manual execution triggers were observed during Phase 10.

Pull request execution is configured but was not independently verified during this milestone.

## 5. CI Architecture

```mermaid
flowchart TD
    A[GitHub Repository] --> B[Workflow Trigger]
    B --> C[Ubuntu Runner]
    C --> D[Repository Checkout]
    D --> E[Node.js Setup]
    E --> F[npm ci]
    F --> G[TypeScript Compilation]
    G --> H[Install Playwright Browsers]
    H --> I[Test Discovery]
    I --> J[Cross-Browser Regression]
    J --> K[CI Quality Gate]
    J --> L[Allure Report Generation]
    K --> M[GitHub Job Summary]
    L --> N[Report Artifacts]
    J --> O[Execution Evidence]
```

## 6. Execution Environment

| Configuration | Local | CI |
|---|---|---|
| Operating System | Windows | Ubuntu 24.04 |
| Node.js | 22.22.2 | 22.22.2 |
| Workers | Automatic | 1 |
| Retries | 0 | 2 |
| Browser Engines | 3 | 3 |
| Job Timeout | Not applicable | 45 minutes |

The CI environment uses a single worker to prioritize predictable execution.

The local environment supports parallel execution.

## 7. Dependency Management

Dependencies are installed using:

```bash
npm ci
```

The command uses the committed package-lock.json file.

The workflow configures npm dependency caching through the Node.js setup action.

Browser binaries and Linux dependencies are installed using:

```bash
npx playwright install --with-deps
```

No additional runtime package was introduced during Phase 10.

## 8. Workflow Stages

| Stage | Responsibility |
|---|---|
| Checkout repository | Retrieve source code |
| Setup Node.js | Configure runtime and npm cache |
| Verify execution environment | Display Node.js and npm versions |
| Install dependencies | Install locked dependencies |
| TypeScript compilation | Validate type safety |
| Install Playwright browsers | Install browser engines |
| Discover test scenarios | Discover configured tests |
| Execute regression | Run all configured test projects |
| Verify CI results | Apply execution quality gates |
| Generate Allure report | Process raw execution results |
| Upload HTML report | Preserve native Playwright report |
| Upload Allure report | Preserve generated report |
| Upload raw results | Preserve Allure execution data |
| Upload history | Preserve current history file |
| Upload execution evidence | Preserve available debugging artifacts |
| Publish summary | Display pipeline information |

## 9. CI Verification Utility

Source file:

`scripts/verify-ci.cjs`

Execution command:

```bash
npm run ci:verify
```

Input files:

- test-results/run-summary.json
- allure-results/*-result.json

The utility validates exact scenario and browser identities rather than relying only on aggregate test counts.

It distinguishes configured executions from individual retry attempts.

## 10. Expected Execution Identity

Execution identities combine the scenario ID with the Playwright project name.

Examples:

```text
AUTH-001:chromium
AUTH-001:firefox
AUTH-001:webkit

CART-005:chromium-authenticated
CART-005:firefox-authenticated
CART-005:webkit-authenticated

DEF-001:chromium
DEF-001:firefox
DEF-001:webkit

SETUP:setup
```

Missing, unexpected or duplicate Playwright execution identities are rejected.

## 11. Quality Gate Acceptance Criteria

| Metric | Required Baseline |
|---|---:|
| Business Scenarios | 45 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Total Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Unique Allure Execution Identities | 136 |
| Confirmed Application Defects | 2 |

These values represent configured acceptance criteria rather than independently measured Phase 10 execution statistics.

## 12. Quality Gate Rules

| Execution Condition | Decision |
|---|---|
| Standard scenario passes normally | Accept |
| Known defect produces expected failure | Accept |
| Known defect unexpectedly passes | Reject |
| Unexpected test failure | Reject |
| Flaky outcome | Reject |
| Missing test identity | Reject |
| Duplicate Playwright execution | Reject |
| Missing Allure identity | Reject |
| Missing reporting metadata | Reject |
| Incorrect known-defect label | Reject |
| Global Playwright execution errors | Reject |

The quality gate uses a strict regression policy.

## 13. Retry and Flaky Test Strategy

Playwright permits up to two retries in CI.

A retry can provide additional diagnostic information when a test fails unexpectedly.

The CI verifier rejects flaky outcomes even if a subsequent retry succeeds.

Additional Allure raw result files may be generated when retries occur.

The local Allure verifier remains separate because it expects the complete local regression without retries.

## 14. Known Defect Handling

| Bug ID | Test ID | Description |
|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart |

Known defect scenarios preserve their correct business assertions.

Conditional expected failures are used to track confirmed application defects.

Expected defect failures are accepted by the quality gate.

An unexpected pass requires investigation because it may indicate a defect fix.

A successful expected-failure outcome does not establish correct application behavior.

## 15. Reporting Architecture

Four reporters execute during the regression.

| Reporter | Output |
|---|---|
| Line | Terminal |
| HTML | playwright-report/ |
| JSON | test-results/run-summary.json |
| Allure | allure-results/ |

The Allure CLI generates the interactive report after execution.

Report generation and artifact upload are configured to continue after regression failures when results are available.

The original failing workflow status is not intentionally suppressed.

## 16. Workflow Artifacts

| Artifact | Content |
|---|---|
| playwright-html-report | Native HTML report |
| allure-report | Generated Allure report |
| allure-raw-results | Raw Allure results |
| allure-history | Current execution history file |
| test-execution-evidence | JSON results and available screenshots, videos and traces |

Configured artifact retention: 14 days.

Generated files are not committed directly to source control.

## 17. GitHub Actions Summary

The verification utility publishes execution information using:

`GITHUB_STEP_SUMMARY`

The summary contains:

- Quality gate status.
- Unique business scenarios.
- Configured test executions.
- Total execution attempts.
- Normal passes.
- Expected defect failures.
- Unexpected or unclassified outcomes.
- Retried tests.
- Flaky tests.
- Allure result file count.
- Allure execution identities.
- Reporting metadata verification.
- Known defect execution details.
- Individual acceptance checks.

## 18. Concurrency Management

The workflow uses the following configuration:

```yaml
concurrency:
  group: saucedemo-ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Workflow executions in the same group are coordinated.

A newer request can cancel an outdated running workflow.

This reduces unnecessary overlapping execution and resource consumption.

## 19. Technical Issue - Workflow Cancellation

| Field | Details |
|---|---|
| Issue ID | TECH-CI-001 |
| Category | CI infrastructure |
| Workflow Run | 4 |
| Observed Run Attempt | 2 |
| Commit | 93fd62b |
| Branch | main |
| Observed Status | Cancelled |
| Observed Duration | 5 minutes 14 seconds |
| Artifacts | Not available in the observed cancelled attempt |

### Observed Error

GitHub reported that a higher-priority waiting request existed for the same concurrency group.

### Cause

The workflow was configured with cancel-in-progress enabled.

Overlapping requests caused the observed running workflow to be cancelled.

This does not establish an application failure.

### Resolution

- Inspect active and queued workflow executions.
- Execute one workflow independently.
- Avoid overlapping manual execution requests.
- Preserve the existing concurrency configuration.

### Rejected Alternatives

- Removing concurrency without investigation.
- Changing application assertions.
- Increasing timeouts without execution evidence.
- Repeatedly triggering additional workflows.

### Verification

The project owner subsequently confirmed completion of the remote workflow verification checklist.

The successful run's exact attempt, duration, outcome statistics and individual artifact contents were not independently reviewed.

## 20. CI Status Badge

The repository README contains a GitHub Actions workflow status badge.

The badge provides visibility into the relevant workflow status.

External visibility depends on repository access permissions.

## 21. Security

- Repository permissions are read-only.
- Checkout credentials are not persisted.
- Authentication state is generated during execution.
- Authentication state is excluded from configured artifact paths.
- Generated reports remain outside source control.
- Report evidence may contain execution metadata and synthetic customer data.
- Public report publication requires a separate evidence review.

No additional repository secret is required for the existing SauceDemo demonstration accounts.

## 22. Execution History

The current Allure history file is uploaded as an artifact when available.

GitHub-hosted runners use fresh execution environments.

Uploading a history file does not automatically restore history during subsequent workflow runs.

Persistent CI history management is planned for Phase 11.

## 23. Local Verification Commands

```bash
node --check scripts/verify-ci.cjs
npm run typecheck
npm run test:list
npm run test:allure
npm run allure:verify
npm run ci:verify
```

## 24. Manual Workflow Execution

1. Open the GitHub repository.
2. Select Actions.
3. Select SauceDemo E2E CI.
4. Select Run workflow.
5. Choose the main branch.
6. Trigger the workflow once.
7. Inspect execution status and artifacts.

Avoid creating overlapping requests for the same concurrency group.

## 25. Troubleshooting

| Issue | Recommended Investigation |
|---|---|
| Dependency installation failure | Inspect lockfile and npm logs |
| TypeScript compilation failure | Inspect compiler errors |
| Browser installation failure | Inspect installation and dependency logs |
| Regression failure | Inspect Playwright report and trace |
| Unexpected defect pass | Retest application behavior |
| Flaky outcome | Inspect failed and successful attempts |
| Missing Allure metadata | Inspect reporting fixture and raw results |
| Quality gate failure | Inspect verification summary |
| Workflow cancellation | Inspect concurrency and active requests |
| Missing artifacts | Inspect generation and upload steps |

## 26. Architecture Decisions

| Alternative | Decision |
|---|---|
| Starter workflow | Replaced |
| Duplicate workflows | Rejected |
| npm install in CI | Not selected |
| npm ci | Selected |
| Single CI job | Selected |
| Browser matrix | Deferred |
| Fixed raw result count in CI | Rejected |
| Retry-aware verification | Selected |
| Silently accept flaky tests | Rejected |
| Commit generated reports | Rejected |
| Upload report artifacts | Selected |
| Concurrency control | Preserved |

## 27. Verification Status

The implementation commit and workflow triggering were observed in GitHub screenshots.

The initial concurrency cancellation was independently observed.

The project owner subsequently confirmed remote verification.

The latest successful CI execution statistics and individual artifact contents are not independently recorded.

The established regression acceptance baseline remains 45 business scenarios and 136 configured executions.

## 28. Limitations

- SauceDemo availability is an external dependency.
- Execution duration varies with runner conditions.
- A successful CI run does not establish long-term stability.
- Action major versions are not immutable commit pins.
- Artifact retention is subject to repository policy.
- The quality gate assumes the complete regression.
- Persistent CI history is not yet implemented.
- Public report delivery is not yet implemented.
- This pipeline does not deploy the external SauceDemo application.

## 29. Future Improvements

- Persistent Allure history.
- GitHub Pages report publication.
- Docker-based automation execution.
- Final regression verification.
- Portfolio-ready documentation.

---

**Current Milestone:** Phase 10

**Implementation Status:** Completed

**Remote Verification:** User-confirmed

**Planned Business Scenarios:** 45

**Confirmed Application Defects:** 2

**Target Release:** v1.3.0

**Next Milestone:** Phase 11 - GitHub Pages Report Publishing
