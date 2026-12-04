# Continuous Integration and Delivery Architecture

> Current release policy: Public repository and report access confirmed by repository owner. Phase 14 public-safe CI supersedes older remote private artifact and mixed-history descriptions. See [Publication Controls](portfolio-publication.md). Historical results below remain unchanged.

## 1. Overview

The SauceDemo E-commerce E2E Test Automation
Framework uses GitHub Actions to automate
cross-browser regression, execution verification,
report generation and public report publication.

Phase 12 introduces Docker as an additional
local execution environment.

| Field | Details |
|---|---|
| CI Platform | GitHub Actions |
| Workflow | SauceDemo E2E CI |
| Primary Branch | main |
| Runner | Ubuntu 24.04 |
| CI Node.js | 22.22.2 |
| Browser Engines | Chromium, Firefox, WebKit |
| Business Scenarios | 45 |
| Configured Executions | 136 |
| Latest Milestone | Phase 12 |
| Target Release | v1.5.0 |

## 2. CI/CD Objectives

- Execute automated regression consistently.
- Detect unexpected application failures.
- Detect flaky execution outcomes.
- Validate framework compilation.
- Preserve known defect traceability.
- Generate machine-readable execution results.
- Preserve private debugging evidence.
- Maintain eligible Allure history.
- Publish sanitized public reports.
- Provide meaningful execution summaries.
- Support reproducible containerized regression.

## 3. Workflow Definition

```text
.github/workflows/playwright.yml
```

The workflow contains two primary jobs:

| Job | Responsibility |
|---|---|
| e2e | Regression, verification and reporting |
| deploy | Approved GitHub Pages deployment |

The deployment job depends on successful
completion of the regression job.

## 4. Workflow Triggers

| Trigger | Purpose |
|---|---|
| Push to main | Automatic regression |
| Pull request targeting main | Change verification |
| workflow_dispatch | Manual execution |

The workflow does not deploy public reports
from pull request executions.

## 5. Concurrency Management

The workflow uses a concurrency group
associated with the workflow and Git reference.

```yaml
concurrency:
  group: saucedemo-ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

New executions can cancel older executions
within the same concurrency group.

This reduces redundant execution but can
interrupt manually triggered runs.

Avoid unnecessarily starting overlapping
workflow executions.

## 6. Workflow Permissions

The workflow follows job-specific permission
configuration.

The regression job requires:

- Repository content read access.
- Actions artifact read access for history restoration.

The deployment job requires:

- Repository content read access.
- Pages write access.
- Identity token write access.

Permissions should remain limited to the
operations required by each job.

## 7. Runner Configuration

| Configuration | Value |
|---|---|
| Operating System | ubuntu-24.04 |
| Regression Job Timeout | 45 minutes |
| Deployment Job Timeout | 10 minutes |
| Node.js | 22.22.2 |
| CI | true |
| Workers | 1 |
| Configured Retries | 2 |

GitHub Actions uses the existing Playwright
configuration in CI mode.

## 8. Dependency Installation

The workflow uses the package lockfile
for deterministic npm dependency installation.

```bash
npm ci
```

Node.js setup includes npm dependency caching.

Browser binaries and required Linux
dependencies are installed using:

```bash
npx playwright install --with-deps
```

The remote workflow currently runs directly
on its configured runner rather than inside
the Phase 12 Docker image.

## 9. Workflow Architecture

```mermaid
flowchart TD
    A[Push or Pull Request or Manual Trigger] --> B[Checkout]
    B --> C[Setup Node.js]
    C --> D[Install Dependencies]
    D --> E[TypeScript Validation]
    E --> F[Install Browsers]
    F --> G[Test Discovery]
    G --> H[Cross-Browser Regression]
    H --> I[CI Quality Gate]
    H --> J[Restore Eligible History]
    J --> K[Private Allure Generation]
    K --> L[Private Artifact Upload]
    I --> M{Acceptance and Publication Conditions}
    L --> M
    M -->|Satisfied| N[Sanitized Public Report]
    N --> O[Public Preview Artifact]
    O --> P[Save History State]
    P --> Q{Publication Enabled?}
    Q -->|Yes| R[Upload Pages Artifact]
    R --> S[Deploy GitHub Pages]
    Q -->|No| T[Publication Skipped]
    M -->|Not Satisfied| U[No Public Deployment]
```

## 10. TypeScript Validation

```bash
npm run typecheck
```

This command validates TypeScript compilation
without generating JavaScript output.

Compilation failures prevent later successful
execution stages.

## 11. Test Discovery

```bash
npm run test:list
```

The expected configured suite contains:

```text
Total: 136 tests in 9 files
```

Test discovery validates suite configuration
and scenario availability.

Discovery alone does not establish successful
functional behavior.

## 12. Regression Execution

```bash
npm run test:allure
```

The regression command cleans previous
generated Allure results and executes the
complete Playwright suite.

The workflow covers Chromium, Firefox and
WebKit using the configured browser projects.

## 13. CI Quality Gate

```text
scripts/verify-ci.cjs
```

Execution command:

```bash
npm run ci:verify
```

The verifier reads Playwright JSON results
and Allure raw execution records.

It checks scenario identity, expected
classification, reporting metadata and
execution consistency.

The verifier produces a nonzero exit code
when acceptance requirements are not met.

## 14. Regression Acceptance Contract

| Metric | Required |
|---|---:|
| Unique Business Scenarios | 45 |
| Configured Executions | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Flaky Tests | 0 |
| Unique Allure Execution Identities | 136 |
| Complete Reporting Metadata | 136 |
| Global Playwright Errors | 0 |

The expected clean execution contains
136 attempts with no retries.

Retry information is recorded by the verifier.

Flaky outcomes are rejected.

## 15. Known Defect Classification

| Scenario | Bug ID | Expected Executions |
|---|---|---:|
| DEF-001 | BUG-001 | 3 |
| DEF-002 | BUG-002 | 3 |
| Total | | 6 |

The framework recognizes specific known
application defect behavior.

Expected failures are accepted only according
to the existing conditional defect logic.

The quality gate must not classify arbitrary
unexpected failures as known defects.

## 16. Retry and Flaky Test Strategy

The Playwright configuration permits two
retries in CI mode.

Retries provide additional execution
information when failures occur.

A test that fails initially and passes
on retry is classified as flaky.

The CI acceptance strategy rejects flaky
outcomes rather than silently treating them
as clean passes.

## 17. Execution Summary

The CI verifier generates a Markdown
execution summary containing:

- Unique business scenarios.
- Configured executions.
- Execution attempts.
- Normal passes.
- Expected defect failures.
- Unexpected outcomes.
- Retry information.
- Flaky outcomes.
- Allure result counts.
- Metadata completeness.
- Known defect traceability.
- Acceptance check results.

Workflow summaries provide a concise view
of the execution outcome.

## 18. Private Report Generation

```bash
npm run allure:generate
```

Private Allure generation is attempted when
raw results exist and the applicable workflow
conditions permit execution.

Private reports provide complete debugging
information for authorized investigation.

They must not be directly published as
the sanitized public report.

## 19. Private Artifact Management

The remote workflow preserves relevant:

- Playwright HTML reports.
- Playwright JSON execution summaries.
- Raw Allure results.
- Private Allure reports.
- Execution evidence.

The standard report artifact uploads request
14-day retention.

Artifacts remain subject to GitHub repository
access, retention and storage policies.

## 20. Persistent History Restoration

The workflow restores eligible previous
history after regression execution and before
private report generation.

This avoids losing restored public history
when Playwright cleans its output directory.

The persisted history artifact is named:

```text
allure-history-state-v1
```

The artifact contains:

```text
private.jsonl
public.jsonl
```

The workflow searches eligible nonexpired
artifacts associated with main and the
same repository.

The current workflow run is excluded from
the previous-history selection.

## 21. History Preservation

Private history destination:

```text
allure-history.jsonl
```

Public history destination:

```text
test-results/public-allure-history.jsonl
```

The workflow saves the generated history
files into a persistent history artifact.

Requested retention: 90 days.

History continuity depends on artifact
availability and successful eligible
workflow execution.

This mechanism does not guarantee indefinite
history retention.

## 22. Public Report Preparation

```bash
npm run report:public
```

Public report preparation reconstructs
execution results using approved metadata.

The public dataset excludes copied private
attachments and raw credentials.

The separate public Allure configuration
generates a single-file report.

The prepared Pages directory contains:

```text
test-results/pages-site/
  index.html
  .nojekyll
```

## 23. Public Report Verification

Before publication, the workflow verifies
that the public site entry point exists
and is not empty.

The workflow also verifies that the required
.nojekyll file exists.

The prepared Pages directory must contain
the expected two files.

The sanitized report is uploaded as a
preview artifact for review.

These checks do not replace a complete
security inspection.

## 24. Publication Approval

GitHub repository variable:

```text
PUBLISH_PUBLIC_REPORT
```

Enabled value:

```text
true
```

Publication requires the configured
workflow conditions, successful preceding
execution and the approval variable.

The repository variable is managed through
GitHub repository settings.

It is not required to be hardcoded in
the workflow.

## 25. Current Main Verification

Before public report preparation, the
workflow checks that the workflow commit
matches the current main branch reference.

This helps prevent publication from an
outdated eligible execution.

The check does not establish that the
source cannot change after verification.

## 26. GitHub Pages Deployment

The deployment job uses GitHub Pages
artifact upload and deployment actions.

The environment is:

```text
github-pages
```

Live report:

https://shaddy007.github.io/saucedemo-playwright-automation/

The deployment job runs only when the
configured publication conditions are met.

The tested SauceDemo application itself is
not deployed by this workflow.

## 27. Verified Remote Execution History

### Phase 10

An initial overlapping workflow execution
was observed as cancelled.

Subsequent successful remote verification
was confirmed by the project owner.

### Phase 11

| Metric | Run 9, Attempt 3 | Run 10 |
|---|---:|---:|
| Implementation Commit | 661b2c8 | 661b2c8 |
| Configured Executions | 136 | 136 |
| Normal Passes | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Retried Tests | 0 | 0 |
| Flaky Tests | 0 | 0 |
| Workflow Duration | 6m 45s | 8m 21s |
| Artifacts | 7 | 8 |
| Private History Entries | 1 | 2 |
| Public History Entries | 1 | 2 |
| Quality Gate | Passed | Passed |
| Pages Deployment | Skipped | Successful |

Run 9 reference:

https://github.com/Shaddy007/saucedemo-playwright-automation/actions/runs/47210656802

Run 10 confirmed successful history
restoration and public report deployment.

Final Phase 11 documentation and release
completion were confirmed by the project
owner.

## 28. Docker Execution Integration

Phase 12 provides a separate local
containerized execution environment.

The same automation framework and CI
quality gate are reused.

```mermaid
flowchart TD
    A[npm run docker:test] --> B[Build Version-Matched Image]
    B --> C[Create Linux Container]
    C --> D[TypeScript Validation]
    D --> E[Test Discovery]
    E --> F[Cross-Browser Regression]
    F --> G[CI Quality Gate]
    F --> H[Private Allure Report]
    G --> I{Acceptance Passed?}
    I -->|Yes| J[Public Report Generation]
    I -->|No| K[Skip Public Report]
    H --> L[Artifact Export]
    J --> L
    K --> L
    L --> M[Container Cleanup Decision]
    M --> N[Host Exit Status]
```

## 29. Docker Execution Commands

Build the framework image:

```bash
npm run docker:build
```

Execute complete containerized regression:

```bash
npm run docker:test
```

The Docker utility rebuilds the image using
the current source and lockfile.

Unchanged build layers may be reused.

## 30. Verified Docker Quality Gate

Execution date: December 4, 2026.

| Metric | Actual |
|---|---:|
| Unique Business Scenarios | 45 |
| Configured Executions | 136 |
| Execution Attempts | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Retried Tests | 0 |
| Flaky Tests | 0 |
| Allure Raw Results | 136 |
| Unique Allure Identities | 136 |
| Complete Reporting Metadata | 136 |
| Global Playwright Errors | 0 |
| Regression Duration | 5.2 minutes |
| Container Exit Code | 0 |

All acceptance checks passed.

Both known application defects were
reproduced across all three browser engines.

## 31. Docker Exit Status and Evidence

The Docker utility reports success only
when required execution stages succeed,
the container exits successfully and
required evidence is exported.

Final verified result:

```text
Container exit code: 0
Artifact export: PASSED
Docker regression: PASSED
```

Docker evidence is preserved in:

```text
test-results/docker-evidence/
```

The execution utility retains the container
when required artifact export fails.

## 32. Execution Environment Comparison

| Feature | Native Local | Docker Local | GitHub Actions |
|---|---|---|---|
| Full Regression | Yes | Yes | Yes |
| Cross-Browser | Yes | Yes | Yes |
| Parallel Capability | Yes | Configured CI Mode | Configured CI Mode |
| CI Quality Gate | Manual | Automatic | Automatic |
| Private Reports | Yes | Yes | Yes |
| Sanitized Public Report | Manual | Automatic | Conditional |
| Persistent Remote History | No | No | Yes |
| GitHub Pages Deployment | No | No | Conditional |

Docker execution currently uses one worker.

Local Docker history remains independent
of remote reporting history.

## 33. Technical Incident History

### TECH-CI-001

Workflow run 4, attempt 2, was cancelled
after 5 minutes and 14 seconds.

The reported reason involved another
execution in the same concurrency group.

The concurrency policy was preserved.

Independent workflow execution resolved
the observed interruption.

### TECH-PAGES-001

Required public reporting implementation
files were initially missing.

Creating the required script and
configuration enabled successful report
preparation.

### TECH-DOCKER-001

Docker CLI was available but the Linux
Engine named pipe was initially inaccessible.

Starting Docker Desktop was followed by
successful Linux Engine connectivity.

Subsequent image builds and regression
completed successfully.

The precise underlying startup condition
was not independently established.

## 34. Security and Operational Limitations

- Workflow permissions are job-specific.
- Private artifacts require appropriate access.
- Public reports contain approved execution data.
- Public result counters are not exhaustive security scans.
- History depends on artifact availability.
- Overlapping executions can be cancelled.
- GitHub Pages publication is conditional.
- Docker history is separate from CI history.
- Docker and remote CI Node.js versions differ.
- Remote GitHub Actions has not been migrated to Docker.
- Docker evidence may be removed by native output cleanup.

## 35. Verification Checklist

- [x] GitHub Actions configured.
- [x] Cross-browser regression implemented.
- [x] CI quality gate implemented.
- [x] Private artifact generation verified.
- [x] Public report preparation verified.
- [x] History restoration verified.
- [x] GitHub Pages deployment verified.
- [x] Docker image build verified.
- [x] Docker regression verified.
- [x] Docker quality gate verified.
- [x] Docker artifact export verified.
- [x] Docker container cleanup verified.
- [ ] Remote CI verified after Phase 12 commit.
- [ ] Phase 12 version released.

## 36. Related Documentation

- [Framework Architecture](framework-architecture.md)
- [Reporting Architecture](reporting.md)
- [Pages Reporting](pages-reporting.md)
- [Docker Integration](docker.md)
- [Test Coverage](test-coverage.md)

Official references:

- https://docs.github.com/en/actions
- https://docs.github.com/en/pages
- https://playwright.dev/docs/ci
- https://playwright.dev/docs/docker

---

**Latest Milestone:** Phase 12 - Docker Integration

**Docker Quality Gate:** PASSED

**Target Release:** v1.5.0

**Post-Commit Remote Verification:** Pending

**Next Milestone:** Phase 13 - Final Regression and Professional Documentation
