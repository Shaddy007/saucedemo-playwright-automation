# Continuous Integration and Delivery Architecture

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Automation |
| Automation Framework | Playwright |
| Language | TypeScript |
| CI Provider | GitHub Actions |
| Report Hosting | GitHub Pages |
| Workflow | SauceDemo E2E CI |
| Runner | Ubuntu 24.04 |
| Node.js | 22.22.2 |
| Current Milestone | Phase 11 |
| Target Release | v1.4.0 |

## 2. Objectives

- Automate cross-browser regression.
- Ensure reproducible dependency installation.
- Validate TypeScript before execution.
- Maintain independent test execution.
- Detect unexpected failures and flaky tests.
- Preserve confirmed defect traceability.
- Generate professional execution reports.
- Preserve private debugging evidence.
- Publish sanitized public reports.
- Maintain persistent reporting history.

## 3. Workflow Configuration

Source:

`.github/workflows/playwright.yml`

The original Playwright starter workflow was replaced during Phase 10.

Phase 11 extends the existing workflow with persistent Allure history and GitHub Pages deployment.

## 4. Workflow Triggers

| Trigger | Responsibility |
|---|---|
| Push to main | Validate committed changes |
| Pull request targeting main | Validate proposed changes |
| workflow_dispatch | Manual regression execution |

Push and manual workflow triggers were verified.

Pull request execution is configured but was not independently verified during Phase 11.

## 5. CI Architecture

```mermaid
flowchart TD
    A[Repository Event] --> B[Ubuntu Runner]
    B --> C[Checkout Repository]
    C --> D[Setup Node.js]
    D --> E[npm ci]
    E --> F[TypeScript Compilation]
    F --> G[Install Playwright Browsers]
    G --> H[Test Discovery]
    H --> I[Cross-Browser Regression]
    I --> J[CI Quality Gate]
    J --> K[Restore Previous History]
    K --> L[Private Allure Report]
    L --> M[Private Artifacts]
    L --> N[Sanitized Public Report]
    N --> O[Save Persistent History]
    N --> P[Public Preview]
    O --> Q[Pages Artifact]
    Q --> R[GitHub Pages Deployment]
```

## 6. Execution Environment

| Configuration | Local | CI |
|---|---|---|
| Operating System | Windows | Ubuntu 24.04 |
| Node.js | 22.22.2 | 22.22.2 |
| Workers | Automatic | 1 |
| Retries | 0 | 2 |
| Browser Engines | 3 | 3 |
| Regression Job Timeout | Not applicable | 45 minutes |

The deployment job uses a separate 10-minute timeout.

## 7. Dependency Management

Locked dependency installation:

```bash
npm ci
```

The workflow uses the committed package-lock.json.

The Node.js setup action caches npm downloads.

Browser installation:

```bash
npx playwright install --with-deps
```

No additional npm dependency was introduced specifically for Phase 11.

## 8. Workflow Jobs

| Job ID | Job Name | Responsibility |
|---|---|---|
| e2e | Cross-Browser E2E Regression | Testing, verification, reporting and artifact preparation |
| deploy | Deploy Public Allure Report | GitHub Pages deployment |

The deployment job depends on successful completion of the regression job.

## 9. Regression Pipeline Stages

| Stage | Responsibility |
|---|---|
| Checkout repository | Retrieve committed source |
| Setup Node.js | Configure Node runtime |
| Verify execution environment | Display runtime versions |
| Install dependencies | Install locked dependencies |
| TypeScript compilation | Validate source types |
| Install Playwright browsers | Prepare browser engines |
| Discover test scenarios | Discover configured tests |
| Execute cross-browser regression | Execute complete regression |
| Verify CI execution results | Apply acceptance criteria |
| Restore previous Allure history | Restore eligible history |
| Generate Allure report | Generate private report |
| Upload Playwright HTML report | Preserve native report |
| Upload Allure report | Preserve private report |
| Upload Allure raw results | Preserve raw results |
| Upload Allure history | Preserve private history |
| Upload test execution evidence | Preserve debugging evidence |
| Verify current main commit | Prevent outdated publication |
| Generate sanitized public report | Build approved public results |
| Verify public report files | Validate publication directory |
| Upload public report preview | Preserve reviewable HTML |
| Prepare persistent history | Collect both history files |
| Save persistent Allure history | Upload history state |
| Upload GitHub Pages artifact | Package public website |
| Publish workflow summary | Publish execution information |

## 10. CI Verification Utility

File:

`scripts/verify-ci.cjs`

Command:

```bash
npm run ci:verify
```

Input:

- test-results/run-summary.json
- allure-results/*-result.json

The verifier distinguishes unique configured execution identities from individual retry attempts.

It validates execution results without modifying test outcomes.

## 11. Expected Execution Identity

Execution identities combine scenario IDs with Playwright project names.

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

## 12. Quality Gate Acceptance Criteria

| Metric | Required Result |
|---|---:|
| Business Scenarios | 45 |
| Browser Engines | 3 |
| Business Executions | 135 |
| Authentication Setup | 1 |
| Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Unique Allure Execution Identities | 136 |
| Confirmed Application Defects | 2 |

## 13. Quality Gate Rules

| Execution Condition | Decision |
|---|---|
| Normal expected pass | Accept |
| Confirmed expected defect failure | Accept |
| Unexpected pass | Reject |
| Unexpected failure | Reject |
| Flaky outcome | Reject |
| Missing execution identity | Reject |
| Duplicate Playwright identity | Reject |
| Missing Allure execution identity | Reject |
| Missing reporting metadata | Reject |
| Incorrect defect label | Reject |
| Global Playwright errors | Reject |

## 14. Retry Strategy

Playwright permits up to two retries in CI.

The CI verifier rejects flaky outcomes even when a later retry passes.

Additional raw Allure result files may exist when retries occur.

The local reporting verifier and CI verifier remain separate.

## 15. Known Defects

| Bug ID | Scenario | Description |
|---|---|---|
| BUG-001 | DEF-001 | Incorrect product images |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart |

Known defects retain correct business assertions.

Conditional expected failures preserve defect detection.

An unexpected pass requires investigation because it may indicate that a defect was fixed.

## 16. Reporting Outputs

| Reporter | Output |
|---|---|
| Line | Terminal |
| HTML | playwright-report/ |
| JSON | test-results/run-summary.json |
| Allure | allure-results/ |

Generated reports:

- allure-report/
- test-results/public-allure-report/

The complete private report remains available separately from the public report.

Private report generation and evidence upload are configured to continue after regression failures when the required results exist.

Public report generation requires successful preceding execution stages.

## 17. Workflow Artifacts

| Artifact | Retention |
|---|---|
| playwright-html-report | 14 days |
| allure-report | 14 days |
| allure-raw-results | 14 days |
| allure-history | 14 days |
| test-execution-evidence | 14 days |
| public-allure-report-preview | 14 days |
| allure-history-state-v1 | 90 days requested |
| github-pages-N | Pages artifact retention policy |

Artifact retention is subject to repository and platform policies.

## 18. Concurrency Management

```yaml
concurrency:
  group: saucedemo-ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Overlapping workflow requests in the same concurrency group are coordinated.

A newer request can cancel an outdated execution.

This reduces unnecessary runner resource usage.

## 19. Technical Issue - Workflow Cancellation

| Field | Details |
|---|---|
| Issue ID | TECH-CI-001 |
| Run | 4 |
| Attempt | 2 |
| Commit | 93fd62b |
| Status | Cancelled |
| Duration | 5m 14s |

GitHub reported that a higher-priority waiting request existed for the same concurrency group.

The cancellation was caused by overlapping workflow requests under the configured concurrency policy.

Resolution:

- Inspect active and queued workflows.
- Execute one independent workflow.
- Avoid repeatedly triggering manual executions.
- Preserve concurrency control.

This was a CI infrastructure event, not an application defect.

Phase 10 subsequent completion was confirmed by the project owner.

## 20. GitHub Actions Summary

The CI verifier writes Markdown to GITHUB_STEP_SUMMARY.

Summary information includes:

- Quality gate status.
- Unique business scenarios.
- Configured test executions.
- Total execution attempts.
- Normal passes.
- Expected defect failures.
- Unexpected outcomes.
- Retried tests.
- Flaky tests.
- Allure result files.
- Allure execution identities.
- Complete metadata count.
- Known defect outcomes.
- Acceptance checks.

Phase 11 also publishes history counts and publication configuration.

## 21. Security and Permissions

Workflow-level permission:

```yaml
permissions:
  contents: read
```

Regression job permissions:

```yaml
permissions:
  contents: read
  actions: read
```

Deployment job permissions:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

Checkout credentials are not persisted.

Authentication state is excluded from configured artifact paths.

Public reporting uses approved metadata rather than complete private evidence.

## 22. Local Verification Commands

```bash
node --check scripts/verify-ci.cjs
node --check scripts/build-public-report.cjs
npm run typecheck
npm run test:list
npm run test:allure
npm run allure:verify
npm run ci:verify
npm run allure:generate
npm run report:public
```

## 23. Manual Execution

1. Open the repository Actions tab.
2. Select SauceDemo E2E CI.
3. Select Run workflow.
4. Choose main.
5. Trigger the workflow once.
6. Inspect the execution summary and artifacts.

Avoid overlapping manual workflow requests.

## 24. Troubleshooting

| Issue | Investigation |
|---|---|
| Dependency installation failure | Inspect npm logs and lockfile |
| Compilation error | Inspect TypeScript diagnostics |
| Browser installation failure | Inspect browser setup logs |
| Regression failure | Inspect Playwright report and trace |
| Flaky outcome | Inspect failed and successful attempts |
| Quality gate failure | Inspect execution summary |
| Metadata failure | Inspect raw result labels |
| Cancellation | Inspect concurrency and active requests |
| Missing history | Inspect history artifact availability |
| Deployment skipped | Inspect branch and publication variable |
| Deployment failure | Inspect Pages job logs |

## 25. Architecture Decisions

| Alternative | Decision |
|---|---|
| Starter workflow | Replaced |
| Duplicate regression workflows | Rejected |
| npm install in CI | Not selected |
| npm ci | Selected |
| Single regression job | Selected |
| Browser matrix | Deferred |
| Fixed CI raw result count | Rejected |
| Retry-aware verification | Selected |
| Silently accept flaky tests | Rejected |
| Commit generated reports | Rejected |
| Upload artifacts | Selected |
| Concurrency control | Preserved |

## 26. Phase 10 Verification History

The implementation commit and workflow triggering were observed.

The initial concurrency cancellation was independently observed.

Subsequent Phase 10 remote verification and version release were confirmed by the project owner.

Exact successful Phase 10 duration and complete artifact contents were not independently recorded.

Phase 11 provides additional measured remote execution evidence.

## 27. CI Status Badge

The README includes a GitHub Actions status badge.

The badge provides workflow status visibility subject to repository access permissions.

The README also includes a separate public Allure report link.

## 28. Current Limitations

- SauceDemo availability is external to the framework.
- Execution duration varies with runner conditions.
- Successful runs do not establish long-term stability.
- Workflow action major versions are not immutable commit pins.
- The quality gate assumes complete regression.
- Artifact history is subject to retention.
- The workflow does not deploy the external SauceDemo application.
- Docker execution remains a future enhancement.

## 29. Phase 11 - Persistent History

The workflow restores previous history before generating updated reports.

History artifact:

`allure-history-state-v1`

Contents:

```text
private.jsonl
public.jsonl
```

Requested retention:

90 days.

Eligible previous main-branch history is restored using the GitHub API.

The current run is excluded from the restoration search.

Private and public histories are maintained separately.

## 30. Phase 11 - Public Report Deployment

### Deployment Source

GitHub Actions.

### Deployment Environment

`github-pages`

### Publication Variable

`PUBLISH_PUBLIC_REPORT`

### Deployment Conditions

- Successful regression.
- Successful CI quality gate.
- Successful sanitized report generation.
- Successful public file verification.
- Main-branch execution.
- Non-pull-request event.
- Current main commit verification.
- Publication variable set to true.

The public deployment job uses actions/deploy-pages@v4.

The Pages artifact uses actions/upload-pages-artifact@v4.

## 31. Measured Remote Execution Results

| Metric | Run 9 | Run 10 |
|---|---:|---:|
| Commit | 661b2c8 | 661b2c8 |
| Workflow Status | Success | Success |
| Business Scenarios | 45 | 45 |
| Configured Executions | 136 | 136 |
| Total Execution Attempts | 136 | 136 |
| Normal Passes | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Retried Tests | 0 | 0 |
| Flaky Tests | 0 | 0 |
| Artifacts | 7 | 8 |
| Duration | 6m 45s | 8m 21s |
| Quality Gate | Passed | Passed |
| Pages Deployment | Skipped | Success |

Run 9 used attempt 3.

Run 10 verified manual execution and public deployment.

## 32. History Restoration Evidence

| History | Run 9 | Run 10 |
|---|---:|---:|
| Private | 1 | 2 |
| Public | 1 | 2 |

Observed message:

Previous history artifact restored successfully.

Cross-run history persistence was verified.

## 33. Reporting Status Distinction

The custom CI quality gate passes when all configured acceptance criteria are satisfied.

The public Allure report preserves six failed application executions corresponding to confirmed known defects.

Allure therefore displays a Report failed banner.

This does not indicate a failed CI pipeline or failed Pages deployment.

Expected defect failures are not normal application passes.

## 34. Live Report

https://shaddy007.github.io/saucedemo-playwright-automation/

Live report rendering was observed.

Unauthenticated access requires separate confirmation.

## 35. Documentation References

- [Framework Architecture](framework-architecture.md)
- [Reporting Architecture](reporting.md)
- [Test Coverage](test-coverage.md)
- [GitHub Pages Reporting](pages-reporting.md)

## 36. Next Milestone

Phase 12 - Docker Integration.

The next milestone will focus on reproducible container-based automation execution.

---

**Latest Milestone:** Phase 11

**CI Quality Gate:** Passed

**Pages Deployment:** Verified

**Persistent History:** Verified

**Target Release:** v1.4.0

**Next Milestone:** Docker Integration
