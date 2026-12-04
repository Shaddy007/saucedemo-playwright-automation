# GitHub Pages and Persistent Allure Reporting

> Current release policy: Public repository and report access confirmed by repository owner. Phase 14 public-safe CI supersedes older remote private artifact and mixed-history descriptions. See [Publication Controls](portfolio-publication.md). Historical results below remain unchanged.

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Automation |
| Milestone | Phase 11 |
| Target Release | v1.4.0 |
| Reporting Engine | Allure Report 3.33.0 |
| CI Provider | GitHub Actions |
| Hosting | GitHub Pages |
| Repository Visibility | Private |
| Website Visibility | Public |
| Implementation | Completed |
| Remote Deployment | Verified |
| History Restoration | Verified |

## 2. Live Report

[View Live Allure Report](https://shaddy007.github.io/saucedemo-playwright-automation/)

The public report provides sanitized automation execution results without exposing the complete private source repository.

## 3. Objectives

- Automate report generation and deployment.
- Preserve historical execution results.
- Maintain separate private and public reporting histories.
- Provide recruiter-accessible automation reports.
- Prevent publication of raw debugging attachments.
- Preserve known application defect visibility.
- Restrict deployment to eligible main-branch executions.

## 4. Architecture

```mermaid
flowchart TD
    A[GitHub Actions] --> B[Cross-Browser Regression]
    B --> C[CI Quality Gate]
    C --> D[Restore Previous History]
    D --> E[Private Allure Report]
    E --> F[Restricted Artifacts]
    E --> G[Public Result Builder]
    G --> H[Sanitized Allure Report]
    H --> I[Public Report Preview]
    H --> J[Persistent History]
    H --> K[Publication Conditions]
    K --> L[GitHub Pages]
```

## 5. Implementation Files

| File | Responsibility |
|---|---|
| allurerc.mjs | Private reporting configuration |
| allure.public.config.mjs | Public reporting configuration |
| scripts/build-public-report.cjs | Sanitized result generation |
| scripts/verify-ci.cjs | CI quality gate |
| .github/workflows/playwright.yml | CI and Pages deployment |
| package.json | Public report generation command |

## 6. Public Report Generation

Command:

```bash
npm run report:public
```

Source execution report:

`test-results/run-summary.json`

Generated outputs:

- test-results/public-allure-results/
- test-results/public-allure-report/
- test-results/public-allure-history.jsonl
- test-results/pages-site/index.html
- test-results/pages-site/.nojekyll

The public report builder constructs independent Allure-compatible result objects using approved metadata.

The complete private report is not copied into the public deployment directory.

## 7. Public Result Validation

The builder validates:

- Expected scenario identifiers.
- Expected browser projects.
- Duplicate execution identities.
- Missing execution results.
- Final execution statuses.
- Expected failure classifications.
- Execution durations.
- Execution timestamps.
- Global Playwright errors.

Stable history identifiers are generated using SHA-256 hashes of scenario and browser execution identities.

Random UUIDs identify individual result records.

## 8. Public Report Security

Published information includes:

- Approved scenario identifiers.
- Approved scenario descriptions.
- Browser projects.
- Final execution statuses.
- Execution durations.
- Test importance.
- Known defect identifiers.
- Historical execution information.
- Selected build metadata.

Excluded source information includes:

- Authentication storage state.
- Session cookies.
- Raw credentials.
- Authentication tokens.
- Generated customer information.
- Original error messages.
- Original stack traces.
- Screenshots.
- Videos.
- Playwright traces.
- Raw execution attachments.

The public result builder uses an explicit metadata allowlist.

The Allure generation process receives a restricted set of environment variables.

Security review remains limited to the inspected scope and is not an absolute guarantee for future reports.

## 9. Persistent History

Allure Report 3 uses JSONL history files.

Private history:

`allure-history.jsonl`

Public history:

`test-results/public-allure-history.jsonl`

Persistent artifact:

`allure-history-state-v1`

Artifact contents:

```text
private.jsonl
public.jsonl
```

Requested artifact retention:

90 days.

Previous history is restored from an eligible main-branch workflow artifact.

Private and public history files are maintained independently.

The initial CI execution starts a new history when no eligible previous artifact exists.

Existing local history is not automatically imported.

## 10. History Restoration Strategy

The workflow uses the GitHub API through the GitHub CLI.

The restoration step:

1. Lists history artifacts.
2. Filters eligible main-branch artifacts.
3. Excludes expired artifacts.
4. Excludes the current workflow run.
5. Selects the latest eligible artifact.
6. Downloads the artifact archive.
7. Restores private and public history files.
8. Generates updated reports.
9. Saves a new history snapshot.

History continuity depends on artifact availability.

## 11. Deployment Configuration

| Configuration | Value |
|---|---|
| Deployment Source | GitHub Actions |
| Deployment Environment | github-pages |
| Deployment Branch | main |
| Deployment Job | Deploy Public Allure Report |
| Publication Variable | PUBLISH_PUBLIC_REPORT |
| Publication Value | true |
| HTTPS | Enabled |

The GitHub Pages deployment uses the generated public site directory.

The deployment job depends on successful completion of the regression and reporting job.

## 12. Publication Conditions

Deployment requires:

- Successful regression execution.
- Successful CI quality gate.
- Successful report generation.
- Successful public file verification.
- Main-branch execution.
- Non-pull-request event.
- Current main commit verification.
- Publication variable set to true.

Pull request workflows cannot publish the public report.

## 13. Workflow Permissions

Regression job:

- contents: read
- actions: read

Deployment job:

- contents: read
- pages: write
- id-token: write

Pages-specific permissions are restricted to the deployment job.

## 14. Publication Approval

Repository variable:

`PUBLISH_PUBLIC_REPORT`

| Value | Behavior |
|---|---|
| Missing | Generate preview without deployment |
| false | Generate preview without deployment |
| true | Enable eligible public deployment |

The public report preview was generated before publication was enabled.

## 15. Verified Execution Results

| Metric | Run 9 | Run 10 |
|---|---:|---:|
| Commit | 661b2c8 | 661b2c8 |
| Workflow Status | Success | Success |
| Business Scenarios | 45 | 45 |
| Configured Executions | 136 | 136 |
| Execution Attempts | 136 | 136 |
| Normal Passes Including Setup | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Retried Tests | 0 | 0 |
| Flaky Tests | 0 | 0 |
| Artifacts | 7 | 8 |
| Total Duration | 6m 45s | 8m 21s |
| CI Quality Gate | Passed | Passed |
| Pages Deployment | Skipped | Success |

Run 9 used attempt 3.

Run 10 was manually triggered after enabling publication.

The Run 10 regression job completed in 7 minutes 59 seconds.

The deployment job completed in 11 seconds.

## 16. History Verification

| History | Run 9 | Run 10 |
|---|---:|---:|
| Private | 1 | 2 |
| Public | 1 | 2 |

Observed workflow message:

Previous history artifact restored successfully.

Both history files increased from one entry to two entries.

This verifies history restoration and accumulation across independent workflow runs.

## 17. Known Defect Presentation

| Bug ID | Scenario | Browser Executions |
|---|---|---:|
| BUG-001 | DEF-001 | 3 |
| BUG-002 | DEF-002 | 3 |
| Total | | 6 |

Known application defects retain their actual failed result status in the public Allure report.

Playwright classifies these outcomes as expected failures.

The custom CI quality gate accepts the confirmed expected-failure outcomes.

Allure displays a Report failed banner because six executions retain their failed status.

This does not indicate a failed CI quality gate or failed Pages deployment.

The displayed 100% indicator must not be interpreted as the proportion of normal application passes.

There are 130 normal passes, including authentication setup, out of 136 configured executions.

No application defect was artificially converted into a normal pass.

## 18. Workflow Artifacts

| Artifact | Purpose |
|---|---|
| playwright-html-report | Native Playwright report |
| allure-report | Complete private Allure report |
| allure-raw-results | Raw execution results |
| allure-history | Private execution history |
| test-execution-evidence | Private debugging evidence |
| public-allure-report-preview | Public report preview |
| allure-history-state-v1 | Persistent history |
| github-pages-N | Pages deployment artifact |

The Pages artifact suffix represents the workflow attempt number.

## 19. Local Verification

```bash
node --check scripts/build-public-report.cjs
node --check allure.public.config.mjs
npm run typecheck
npm run ci:verify
npm run report:public
```

Observed report generation output:

```text
Public result files: 136
Normal passes: 130
Expected defect failures: 6
Unexpected outcomes: 0
Raw attachments copied: 0
Raw credentials copied: 0
Public history entries: 1
Public Pages files prepared: 2
Public report preparation: PASSED
```

## 20. Technical Issues

### TECH-PAGES-001 - Missing Implementation Files

The initial syntax verification reported MODULE_NOT_FOUND because the public report builder had not been created.

The public configuration file was also initially missing.

Resolution:

- Create scripts/build-public-report.cjs.
- Create allure.public.config.mjs.
- Save both files.
- Verify file existence.
- Execute syntax validation.
- Generate the public report.

The subsequent public report generation completed successfully.

This was a local implementation issue, not an application defect.

### Line Ending Warnings

Git displayed LF-to-CRLF conversion warnings on Windows.

These warnings did not establish a code or test failure.

## 21. Verification Checklist

- [x] Public configuration created.
- [x] Public report builder created.
- [x] TypeScript compilation completed.
- [x] Local CI quality gate passed.
- [x] Public report contains 136 results.
- [x] Known defect identifiers remain visible.
- [x] Local report rendering verified.
- [x] Remote report preview generated.
- [x] Previous history restored.
- [x] Private history increased to two entries.
- [x] Public history increased to two entries.
- [x] GitHub Pages deployment succeeded.
- [x] Live report rendering observed.
- [ ] Unauthenticated access independently verified.

## 22. Troubleshooting

| Issue | Investigation |
|---|---|
| MODULE_NOT_FOUND | Verify public report builder path |
| Missing configuration | Verify allure.public.config.mjs |
| Invalid execution results | Inspect CI verification output |
| Missing history | Inspect previous artifacts |
| Deployment skipped | Inspect branch and publication variable |
| Deployment failed | Inspect Pages configuration and logs |
| Report failed banner | Check expected and unexpected failure classifications |
| Missing report content | Inspect sanitized result generation |

## 23. Architecture Decisions

| Alternative | Decision |
|---|---|
| Publish the complete private report | Rejected |
| Copy raw Allure result attachments | Rejected |
| Independent sanitized result generation | Selected |
| Allure 2 history directory | Not applicable |
| Allure 3 JSONL history | Selected |
| Separate CI workflows | Rejected |
| Extend the existing workflow | Selected |
| Dedicated deployment job | Selected |
| Unrestricted deployment permissions | Rejected |
| Artifact-based history persistence | Selected |
| Publication approval variable | Selected |

## 24. Limitations

- History storage is subject to artifact retention.
- Deleted or expired history cannot be restored.
- Persistent history is not an unlimited database.
- Only eligible successful executions save the current combined history snapshot.
- Public reports intentionally omit detailed debugging evidence.
- Public reports disclose approved test and build information.
- Two successful executions do not establish long-term stability.
- Future reporting changes require security review.
- Publishing a Pages website does not make its private source repository public.

## 25. Verification Evidence

Run 9:

https://github.com/Shaddy007/saucedemo-playwright-automation/actions/runs/47210656802

Run 10:

Successful regression, previous history restoration and Pages deployment verified through supplied execution screenshots.

Live report:

https://shaddy007.github.io/saucedemo-playwright-automation/

## 26. Official References

- https://allurereport.org/docs/v3/configure/
- https://allurereport.org/docs/history-and-retries/
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

---

**Milestone:** Phase 11

**Implementation:** Completed

**Remote Deployment:** Verified

**Persistent History:** Verified

**Target Release:** v1.4.0

**Next Milestone:** Phase 12 - Docker Integration
