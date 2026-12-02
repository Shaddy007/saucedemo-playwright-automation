# Continuous Integration and Delivery Architecture

## 1. Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Test Automation |
| CI Provider | GitHub Actions |
| Automation Framework | Playwright |
| Programming Language | TypeScript |
| Workflow | SauceDemo E2E CI |
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| Planned Business Scenarios | 45 |
| Browser Engines | 3 |
| Target Release | v1.3.0 |
| Implementation | Configured |
| Remote Verification | Pending |

## 2. Objectives

- Automate regression testing.
- Detect invalid TypeScript code before browser execution.
- Execute tests across three browser engines.
- Preserve test isolation and authentication setup.
- Detect unexpected failures and flaky tests.
- Preserve known application defect traceability.
- Generate professional execution reports.
- Retain debugging evidence.
- Provide consistent and reproducible dependency installation.

## 3. Workflow Configuration

Source file:

`.github/workflows/playwright.yml`

Workflow name:

`SauceDemo E2E CI`

The existing starter workflow is replaced with
a complete regression and reporting pipeline.

## 4. Execution Triggers

| Trigger | Purpose |
|---|---|
| Push to main | Verify committed changes |
| Pull request targeting main | Validate proposed changes |
| workflow_dispatch | Manually execute regression |

Concurrent runs in the same workflow and reference
group cancel outdated executions.

## 5. Pipeline Architecture

```mermaid
flowchart TD
    A[Push / Pull Request / Manual Trigger] --> B[Checkout Repository]
    B --> C[Setup Node.js]
    C --> D[npm ci]
    D --> E[TypeScript Compilation]
    E --> F[Install Browser Dependencies]
    F --> G[Test Discovery]
    G --> H[Cross-Browser Regression]
    H --> I[CI Result Verification]
    H --> J[Allure Report Generation]
    I --> K[GitHub Job Summary]
    J --> L[Report and Evidence Artifacts]
```

## 6. Execution Environment

The pipeline uses an Ubuntu 24.04 GitHub-hosted runner.

Node.js is configured to match the established
local project version.

Dependencies are installed using npm ci and the
committed package-lock.json file.

The npm download cache is reused between eligible
workflow executions.

Browser binaries and required Linux dependencies
are installed using:

```bash
npx playwright install --with-deps
```

## 7. CI Execution Policy

| Configuration | Local | CI |
|---|---|---|
| Workers | Automatic | 1 |
| Retries | 0 | 2 |
| Browser Engines | 3 | 3 |
| TypeScript Compilation | Available | Required |
| Storage State | Generated locally | Generated on runner |
| Report Upload | Not required | Configured |

Existing Playwright execution settings are preserved.

The single CI worker prioritizes stability and
reproducibility over maximum throughput.

## 8. Quality Gates

The pipeline validates:

- Successful dependency installation.
- Successful TypeScript compilation.
- Successful Playwright regression execution.
- Expected test and browser identities.
- Normal passes and expected defect failures.
- Unexpected outcomes.
- Flaky test outcomes.
- Allure result coverage.
- Reporting metadata and known defect labels.

## 9. Retry-Aware CI Verification

Source file:

`scripts/verify-ci.cjs`

Command:

```bash
npm run ci:verify
```

The verification utility checks exact scenario and
browser combinations rather than relying only on
the aggregate test count.

The local reporting verifier remains unchanged.

CI verification distinguishes unique test executions
from individual retry attempts.

Additional raw Allure result files are permitted,
provided all required execution identities and
metadata remain available.

## 10. Full Regression Acceptance Criteria

| Metric | Required Baseline |
|---|---:|
| Business Scenarios | 45 |
| Unique Business Executions | 135 |
| Authentication Setup | 1 |
| Total Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Unique Allure Execution Identities | 136 |
| Confirmed Application Defects | 2 |

These values are acceptance criteria, not measured
GitHub Actions execution results.

## 11. Known Defect Strategy

| Defect | Scenario |
|---|---|
| BUG-001 | DEF-001 |
| BUG-002 | DEF-002 |

Known defects must continue to reproduce their
configured expected-failure behavior across
Chromium, Firefox and WebKit.

An unexpected pass requires defect investigation.

Expected failures are not normal application passes.

## 12. Reporting Artifacts

| Artifact | Content |
|---|---|
| playwright-html-report | Native Playwright report |
| allure-report | Generated Allure report |
| allure-raw-results | Raw Allure execution results |
| allure-history | Current execution history file |
| test-execution-evidence | JSON report, screenshots, videos and traces when generated |

Artifact retention is configured to 14 days.

Evidence is preserved after failures where available.

## 13. Execution Summary

The CI verification utility publishes a Markdown
summary using GITHUB_STEP_SUMMARY.

The summary includes:

- Scenario and execution counts.
- Normal passes.
- Expected defect failures.
- Unexpected outcomes.
- Retried and flaky tests.
- Allure metadata verification.
- Acceptance check results.

## 14. Security

The workflow uses read-only repository permissions.

Checkout credentials are not persisted.

Authentication storage state is generated during
execution and excluded from artifact upload.

Generated reports remain excluded from source control.

Reports can contain application screenshots,
execution data and synthetic customer information.

Public publication requires a separate review.

No additional repository secret is required for
the existing SauceDemo demonstration accounts.

## 15. History Management

The current execution history file is uploaded
as an artifact when available.

GitHub-hosted runners use fresh execution environments.

Uploading history alone does not restore previous
execution history into subsequent workflow runs.

Persistent CI history and public report publishing
are deferred to the next milestone.

## 16. Architecture Decisions

| Alternative | Decision |
|---|---|
| Default starter workflow | Replaced |
| Duplicate workflows | Rejected |
| npm install in CI | Not selected |
| npm ci | Selected |
| Browser matrix | Deferred |
| One job covering all browser projects | Selected |
| Fixed local result-file count in CI | Rejected |
| Retry-aware execution verification | Selected |
| Silently accept flaky tests | Rejected |
| Publish reports directly to Git | Rejected |
| Upload report artifacts | Selected |

## 17. Limitations

- SauceDemo availability is an external dependency.
- CI execution performance differs from local execution.
- A successful CI run does not establish long-term stability.
- Workflow action major versions are not immutable commit pins.
- Artifact retention depends on repository and organization policy.
- The strict verification policy requires the complete regression.
- Expected failure classification depends on the existing defect signatures.
- Persistent historical reporting is not implemented in this milestone.
- The pipeline does not deploy the external SauceDemo application.

## 18. Verification Status

Remote GitHub Actions execution must be reviewed
before marking the CI milestone as verified.

The final workflow run URL, observed outcome counts,
execution duration and artifact availability will
be recorded after successful execution.

---

**Milestone:** Phase 10 - GitHub Actions CI/CD

**Target Release:** v1.3.0

**Remote Verification:** Pending

**Next Milestone:** GitHub Pages Report Publishing
