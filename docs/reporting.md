# Reporting Architecture

> Current release policy: Public repository and report access confirmed by repository owner. Phase 14 public-safe CI supersedes older remote private artifact and mixed-history descriptions. See [Publication Controls](portfolio-publication.md). Historical results below remain unchanged.

## 1. Overview

The SauceDemo E-commerce E2E Test Automation
Framework implements a multi-layer reporting
architecture using Playwright and Allure Report 3.

The reporting system supports local development,
automated CI execution, private debugging,
public portfolio reporting and Docker execution.

| Field | Details |
|---|---|
| Framework | Playwright |
| Language | TypeScript |
| Reporting Engine | Allure Report 3 |
| Latest Observed Allure Version | 3.33.0 |
| Business Scenarios | 45 |
| Configured Executions | 136 |
| Latest Milestone | Phase 12 |
| Target Release | v1.5.0 |

## 2. Reporting Objectives

- Provide readable execution summaries.
- Support detailed failure investigation.
- Maintain business scenario traceability.
- Preserve cross-browser execution information.
- Identify known application defects.
- Detect unexpected and flaky outcomes.
- Preserve execution evidence.
- Maintain historical execution information.
- Generate sanitized public portfolio reports.
- Support containerized report generation.
- Separate public and private information.

## 3. Reporting Architecture

```mermaid
flowchart TD
    A[Playwright Test Execution] --> B[Line Reporter]
    A --> C[HTML Reporter]
    A --> D[JSON Reporter]
    A --> E[Allure Reporter]
    E --> F[Raw Allure Results]
    F --> G[Private Allure Report]
    G --> H[Private History]
    D --> I[CI Quality Gate]
    F --> I
    I --> J[Sanitized Public Results]
    J --> K[Public Allure Report]
    K --> L[Public History]
    K --> M[GitHub Pages]
    G --> N[Private Evidence]
    C --> N
    F --> N
```

## 4. Configured Reporters

| Reporter | Purpose |
|---|---|
| Line | Terminal execution progress |
| HTML | Interactive Playwright report |
| JSON | Machine-readable execution results |
| Allure | Detailed business-oriented reporting |

The reporters are configured in:

```text
playwright.config.ts
```

The reporting system does not replace the
existing functional test architecture.

## 5. Reporting Dependencies

The reporting implementation uses:

- allure-playwright.
- allure-js-commons.
- allure.

Application dependencies are managed through
package.json and package-lock.json.

The installed versions are determined by
the dependency lockfile.

## 6. Reporting Output Structure

```text
playwright-report/
allure-results/
allure-report/
allure-history.jsonl

test-results/
  run-summary.json
  public-allure-results/
  public-allure-report/
  public-allure-history.jsonl
  pages-site/
    index.html
    .nojekyll
  docker-evidence/
```

These directories and files contain generated
execution information.

Generated outputs are excluded from source
control through the existing Git configuration.

## 7. Playwright Line Reporter

The line reporter displays test execution
progress directly in the terminal.

It provides a lightweight execution view
during local, CI and Docker regression.

The final terminal summary reflects
Playwright execution outcomes.

Expected defect failures can be included
in Playwright's successful aggregate
execution count.

## 8. Playwright HTML Reporter

The HTML report provides:

- Test execution results.
- Browser project information.
- Execution duration.
- Test steps.
- Error information.
- Attached execution evidence.
- Trace access when available.

Output directory:

```text
playwright-report/
```

Open the report using:

```bash
npm run report
```

## 9. Playwright JSON Reporter

The JSON reporter produces:

```text
test-results/run-summary.json
```

This file provides machine-readable
execution information.

The CI quality gate and public report
builder consume the JSON execution data.

It is used for automated verification
rather than only visual inspection.

## 10. Allure Raw Results

The Allure reporter produces raw results in:

```text
allure-results/
```

Raw results include execution metadata
and available attachments.

These files are consumed by Allure
report generation and verification.

Raw Allure results are considered private
debugging evidence.

## 11. Private Allure Report

Private report output:

```text
allure-report/
```

Generate the report:

```bash
npm run allure:generate
```

Open the report:

```bash
npm run allure:open
```

Generate and open the report:

```bash
npm run allure:report
```

The private report may contain detailed
execution and debugging information.

## 12. Private Allure Configuration

Configuration file:

```text
allurerc.mjs
```

The private reporting configuration defines:

- Report name.
- Report output directory.
- Execution history location.
- History append behavior.
- Business grouping.
- Report categories.
- Report language.

Private Allure history is stored separately
from generated report files.

## 13. Automatic Reporting Metadata

Metadata implementation:

```text
reporting/allureMetadata.ts
```

Metadata is applied through the automatic
fixture in:

```text
fixtures/testFixtures.ts
```

The metadata fixture avoids requiring
each individual scenario to manually
define the same reporting information.

## 14. Business Grouping

Allure reporting organizes executions
using business-oriented metadata.

| Scenario Prefix | Feature |
|---|---|
| AUTH | Authentication |
| INV | Inventory and Sorting |
| PD | Product Details |
| CART | Shopping Cart |
| CI | Checkout Information |
| CO | Checkout Overview and Completion |
| MENU | Menu and Navigation |
| DEF | Known Defect Detection |

The authentication setup execution is
classified under framework setup.

## 15. Reporting Labels

The reporting system applies relevant:

- Epic.
- Feature.
- Story.
- Scenario identifier.
- Browser project.
- Severity.
- Test tags.
- Known defect identifier.

The reporting metadata provides
traceability across execution environments.

Business scenario identifiers remain
consistent across browser engines.

## 16. Severity Classification

| Severity | Business Scenarios |
|---|---:|
| Blocker | 2 |
| Critical | 39 |
| Normal | 4 |
| Total | 45 |

Blocker scenarios:

- AUTH-001.
- CO-006.

Normal scenarios:

- AUTH-008.
- INV-003.
- MENU-001.
- MENU-003.

Other business scenarios use critical severity
under the current metadata configuration.

The authentication setup receives a separate
framework-specific classification.

Test severity is not the same as
application defect severity.

## 17. Browser Project Labels

The reporting system distinguishes:

- setup.
- chromium.
- firefox.
- webkit.
- chromium-authenticated.
- firefox-authenticated.
- webkit-authenticated.

Browser project labels preserve the
execution identity of individual scenarios.

Each business scenario is represented
across three browser engines.

## 18. Scenario Identity

The framework contains 45 unique
business scenario identifiers.

Execution calculation:

```text
45 scenarios x 3 browser engines = 135
Authentication setup = 1
Total executions = 136
```

The CI verifier checks that each required
execution identity is represented.

The public report builder also generates
stable history identities for scenario
and browser project combinations.

## 19. Known Defect Traceability

| Scenario | Bug ID | Description |
|---|---|---|
| DEF-001 | BUG-001 | Incorrect inventory product images |
| DEF-002 | BUG-002 | Bolt T-Shirt add-to-cart failure |

Relevant defect documentation:

- [BUG-001](bug-reports/BUG-001.md)
- [BUG-002](bug-reports/BUG-002.md)

Both defect scenarios execute across
Chromium, Firefox and WebKit.

The reporting system preserves six
expected defect failures.

## 20. Execution Outcome Interpretation

| Outcome | Meaning |
|---|---|
| Normal Pass | Expected application behavior verified |
| Expected Defect Failure | Recognized known defect reproduced |
| Unexpected Failure | Execution outside accepted expectations |
| Flaky Test | Initial failure followed by retry success |
| Broken Execution | Reporting or execution error classification |

Playwright can report 136 successful
outcomes when six tests correctly
reproduce expected defects.

This does not mean all application
executions passed normally.

The actual expected distribution is:

```text
Normal passes including setup: 130
Expected defect failures: 6
Unexpected outcomes: 0
```

## 21. Evidence Attachments

Private execution evidence may include:

- Failure screenshots.
- Browser traces.
- Videos.
- Product comparison data.
- Shopping cart comparison data.
- Generated customer data.
- Error and assertion details.

Evidence availability depends on
the test and reporter configuration.

The public report builder does not copy
raw private execution attachments.

## 22. Allure Cleanup Strategy

Cleanup implementation:

```text
scripts/clean-allure.cjs
```

Execution command:

```bash
npm run allure:clean
```

The utility removes generated Allure
result and report directories.

Private execution history is preserved
by the cleanup utility.

Complete regression with fresh Allure
results:

```bash
npm run test:allure
```

## 23. Allure Verification Utility

Verification implementation:

```text
scripts/verify-allure.cjs
```

Execution command:

```bash
npm run allure:verify
```

The utility validates the complete
regression reporting baseline.

Expected verification includes scenario
counts, execution identities, reporting
metadata and defect classification.

The complete-suite verifier should be
used with the corresponding full
regression dataset.

## 24. CI Reporting Verification

CI verification implementation:

```text
scripts/verify-ci.cjs
```

Execution command:

```bash
npm run ci:verify
```

The verifier evaluates Playwright JSON
results and Allure raw result files.

It identifies unexpected outcomes,
flaky tests, metadata inconsistencies
and global execution errors.

The quality gate provides a separate
acceptance decision from the Allure
dashboard status.

## 25. Private Reporting History

Private history file:

```text
allure-history.jsonl
```

The private Allure configuration enables
history preservation.

The history file is excluded from Git.

In GitHub Actions, eligible previous
history is restored through workflow
artifacts.

## 26. Public Reporting Configuration

Public configuration file:

```text
allure.public.config.mjs
```

The public configuration defines a
separate report output, reporting history
and single-file report generation.

Public report output:

```text
test-results/public-allure-report/
```

Public history:

```text
test-results/public-allure-history.jsonl
```

The public report remains separate
from the private Allure report.

## 27. Public Report Builder

Implementation:

```text
scripts/build-public-report.cjs
```

Execution command:

```bash
npm run report:public
```

The builder reconstructs approved
execution results from the Playwright
JSON summary.

It uses recognized scenario identifiers,
browser projects, expected outcome
classification and approved metadata.

Unrecognized, inconsistent or incomplete
execution data prevents successful
public report preparation.

## 28. Public Result Sanitization

The public builder reconstructs:

- Approved scenario titles.
- Scenario identifiers.
- Browser projects.
- Execution status.
- Execution timing.
- Business metadata.
- Severity.
- Approved known defect references.

It does not copy raw private result
attachments, raw customer inputs,
raw credentials or private error stacks.

The generated public report may still
include approved execution details
and selected build metadata.

Sanitization reduces exposure but
does not establish a complete security
guarantee.

## 29. Public Defect Reporting

Known application defects remain
visible in the public Allure report.

The expected defect executions retain
failed application status.

Public categories distinguish recognized
known defects from unexpected failures
and broken executions.

The Allure report may display:

```text
Report failed
```

This is consistent with the presence
of failed application executions.

The separate CI quality gate may still
pass because the recognized defects
were correctly reproduced.

An Allure dashboard percentage must
not be confused with the normal
application pass proportion.

## 30. GitHub Pages Publication

Prepared public site:

```text
test-results/pages-site/
  index.html
  .nojekyll
```

Live public report:

https://shaddy007.github.io/saucedemo-playwright-automation/

The existing GitHub Actions workflow
publishes the report when the required
conditions are satisfied.

Publication approval variable:

```text
PUBLISH_PUBLIC_REPORT=true
```

The public site contains the sanitized
report rather than the private debugging
report.

## 31. Persistent Remote Reporting History

History state artifact:

```text
allure-history-state-v1
```

Artifact contents:

```text
private.jsonl
public.jsonl
```

Requested artifact retention: 90 days.

Eligible previous history is restored
before new report generation.

Private and public histories remain
separate.

History continuity depends on artifact
availability and successful eligible
workflow executions.

## 32. Verified Phase 11 Reporting Results

| Metric | Run 9 | Run 10 |
|---|---:|---:|
| Business Scenarios | 45 | 45 |
| Configured Executions | 136 | 136 |
| Normal Passes | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Private History Entries | 1 | 2 |
| Public History Entries | 1 | 2 |

Run 10 confirmed successful history
restoration and GitHub Pages deployment.

The live report was observed rendering
successfully.

Unauthenticated access was not
independently verified during the
original visual review.

## 33. Docker Reporting Architecture

Phase 12 reuses the existing reporting
configuration inside the Linux container.

```mermaid
flowchart TD
    A[Docker Regression] --> B[Playwright HTML]
    A --> C[Playwright JSON]
    A --> D[Allure Raw Results]
    D --> E[Private Allure]
    E --> F[Private History]
    C --> G[CI Quality Gate]
    D --> G
    G --> H[Sanitized Public Results]
    H --> I[Public Allure]
    I --> J[Public History]
    B --> K[Docker Artifact Export]
    C --> K
    D --> K
    E --> K
    F --> K
    I --> K
    J --> K
    K --> L[Host Evidence Directory]
```

Docker does not replace any existing
reporter or functional test.

Private and public reports are generated
inside the container before export.

## 34. Verified Docker Reporting Results

Execution date: December 4, 2026.

| Metric | Actual |
|---|---:|
| Configured Executions | 136 |
| Execution Attempts | 136 |
| Normal Passes Including Setup | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Retried Tests | 0 |
| Flaky Tests | 0 |
| Allure Raw Result Files | 136 |
| Unique Allure Identities | 136 |
| Complete Reporting Metadata | 136 |
| Public Result Files | 136 |
| Raw Attachments Copied | 0 |
| Raw Credentials Copied | 0 |
| Public History Entries | 1 |
| Public Pages Files Prepared | 2 |

Private and public report generation
completed successfully.

The public builder counters describe
the builder's operations rather than
a comprehensive security inspection.

## 35. Docker Artifact Management

Host evidence directory:

```text
test-results/docker-evidence/
```

Verified execution identifier:

```text
2026-12-03T23-45-25-982Z-6392
```

The execution identifier uses UTC.

Each independent Docker execution
receives a separate evidence directory.

Exported artifact structure:

```text
test-results/
  docker-evidence/
    RUN-ID/
      playwright-report/
      allure-results/
      allure-report/
      allure-history.jsonl
      test-results/
        run-summary.json
        public-allure-results/
        public-allure-report/
        public-allure-history.jsonl
        pages-site/
          index.html
          .nojekyll
      container.log
      execution-summary.json
```

The execution utility exports artifacts
using Docker copy operations.

Authentication storage state is not
included in the configured export list.

## 36. Actual Docker Artifact Export

| Artifact | Reported Size |
|---|---:|
| playwright-report | 7.07 MB |
| allure-results | 7.89 MB |
| allure-report | 16.9 MB |
| allure-history.jsonl | 217 kB |
| test-results | 15.1 MB |

Final verified terminal output:

```text
Container exit code: 0
Artifact export: PASSED
Docker regression: PASSED
```

The completed container was removed
after successful artifact export.

The project owner subsequently confirmed
host-side report inspection.

The report screenshots were not
independently inspected.

## 37. Docker Report Inspection

Select the latest execution directory:

```powershell
$latest = Get-ChildItem test-results/docker-evidence -Directory | Sort-Object LastWriteTime -Descending | Select-Object -First 1
```

Inspect exported files:

```powershell
Get-ChildItem $latest.FullName
```

Open the Playwright report:

```powershell
Start-Process (Join-Path $latest.FullName "playwright-report/index.html")
```

Open the sanitized public report:

```powershell
Start-Process (Join-Path $latest.FullName "test-results/pages-site/index.html")
```

Inspect the execution summary:

```powershell
Get-Content (Join-Path $latest.FullName "execution-summary.json")
```

Inspect the container log:

```powershell
Get-Content (Join-Path $latest.FullName "container.log")
```

Docker-generated reports remain local.

They are not automatically published
to GitHub Pages.

## 38. Docker History Isolation

Each independent Docker container
starts with a clean reporting environment.

The generated private and public
history files are exported to the host.

History is not automatically restored
between independent Docker executions.

Docker history is not merged with
GitHub Actions history.

Important Docker evidence should be
archived outside test-results before
subsequent native Playwright execution.

## 39. Reporting Command Reference

| Command | Purpose |
|---|---|
| npm run report | Open Playwright HTML report |
| npm run allure:clean | Remove generated Allure files |
| npm run test:allure | Execute tests with fresh Allure results |
| npm run allure:generate | Generate private Allure report |
| npm run allure:open | Open private Allure report |
| npm run allure:verify | Verify Allure execution records |
| npm run allure:report | Generate and open private report |
| npm run ci:verify | Validate CI acceptance contract |
| npm run report:public | Generate sanitized public report |
| npm run docker:build | Build automation image |
| npm run docker:test | Execute containerized regression |

## 40. Reporting Security

Private execution evidence must be
treated as potentially sensitive.

The framework excludes generated
reports and storage state from Git.

Public reports must not include
unapproved raw evidence.

Docker restricts its build context
to required automation files.

The public report builder generates
a separate approved result dataset.

A comprehensive repository and
history audit is required before
public portfolio release.

## 41. Troubleshooting

| Issue | Investigation |
|---|---|
| Missing Allure results | Verify test execution and reporter configuration |
| Duplicate raw results | Verify cleanup and execution history |
| Missing scenario metadata | Inspect automatic reporting fixture |
| Incorrect severity | Inspect severity mapping |
| Missing report history | Inspect history configuration and restoration |
| Public report preparation failure | Inspect JSON results and quality gate |
| Allure Report failed banner | Review known and unexpected failures |
| Missing Docker report | Inspect container execution log |
| Docker export failure | Inspect retained container |
| Missing historical artifacts | Check retention and artifact availability |

## 42. Technical Issue History

### TECH-REP-001

An enum comparison compilation
error occurred during the Allure
metadata implementation.

The severity resolution logic was
simplified.

### TECH-PAGES-001

Required public reporting files
were initially missing.

Creating the required implementation
files enabled successful public report
generation.

### TECH-DOCKER-001

The Docker Linux Engine was initially
inaccessible.

Starting Docker Desktop was followed
by successful connectivity, image build,
regression and report export.

These incidents were framework or
environment issues rather than
additional confirmed application defects.

## 43. Reporting Verification Checklist

- [x] Playwright HTML reporting implemented.
- [x] JSON execution reporting implemented.
- [x] Allure raw results generated.
- [x] Automatic business metadata implemented.
- [x] Browser project labels verified.
- [x] Known defect metadata verified.
- [x] Private report generation verified.
- [x] Sanitized public report generation verified.
- [x] Remote history restoration verified.
- [x] GitHub Pages deployment verified.
- [x] Docker reporting verified.
- [x] Docker artifact export verified.
- [x] Docker container cleanup verified.
- [ ] Final Phase 12 remote CI verification.
- [ ] Final Phase 12 version release.

## 44. Reporting Limitations

- Expected failures are not normal application passes.
- Report metrics depend on the configured execution scope.
- A successful quality gate is not proof of a defect-free application.
- Historical continuity depends on artifact availability.
- Private artifacts may contain debugging information.
- Sanitization is not an exhaustive security audit.
- Docker history is independent of CI history.
- Docker evidence may be deleted by native test output cleanup.
- Independent Docker executions do not automatically share history.

## 45. Related Documentation

- [Framework Architecture](framework-architecture.md)
- [CI/CD Architecture](ci-cd.md)
- [GitHub Pages Reporting](pages-reporting.md)
- [Docker Integration](docker.md)
- [Test Coverage](test-coverage.md)
- [BUG-001](bug-reports/BUG-001.md)
- [BUG-002](bug-reports/BUG-002.md)

Official references:

- https://playwright.dev/docs/test-reporters
- https://allurereport.org/
- https://allurereport.org/docs/playwright/
- https://playwright.dev/docs/docker

---

**Latest Milestone:** Phase 12 - Docker Integration

**Reporting Verification:** PASSED

**Docker Artifact Export:** PASSED

**Target Release:** v1.5.0

**Remote CI and Release Finalization:** Pending

**Next Milestone:** Phase 13 - Final Regression and Professional Documentation
