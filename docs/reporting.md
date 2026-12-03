# Test Reporting Architecture

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Automation |
| Automation Framework | Playwright |
| Language | TypeScript |
| Reporting Engine | Allure Report 3 |
| Observed Allure Version | 3.33.0 |
| CI Provider | GitHub Actions |
| Public Hosting | GitHub Pages |
| Current Milestone | Phase 11 |
| Target Release | v1.4.0 |

## 2. Reporting Objectives

- Provide clear execution feedback.
- Preserve detailed debugging evidence.
- Maintain requirement and scenario traceability.
- Organize tests by business functionality.
- Identify known application defects.
- Verify execution results programmatically.
- Detect unexpected outcomes and flaky tests.
- Maintain historical execution data.
- Publish sanitized public automation reports.

## 3. Reporting Architecture

```mermaid
flowchart TD
    A[Playwright Test Runner] --> B[Automatic Metadata Fixture]
    B --> C[Business Test Execution]
    C --> D[Line Reporter]
    C --> E[HTML Reporter]
    C --> F[JSON Reporter]
    C --> G[Allure Reporter]
    F --> H[Execution Verification]
    G --> H
    G --> I[Private Allure Report]
    I --> J[Private History]
    H --> K[Sanitized Result Builder]
    K --> L[Public Allure Report]
    L --> M[Public History]
    L --> N[GitHub Pages]
```

## 4. Reporter Responsibilities

| Reporter | Responsibility |
|---|---|
| Line | Real-time terminal feedback |
| HTML | Native Playwright execution report |
| JSON | Machine-readable execution data |
| Allure | Business-oriented reporting and metadata |

The framework retains Playwright HTML alongside Allure because the reports serve complementary purposes.

## 5. Allure Dependencies

The reporting integration uses:

- allure-playwright
- allure-js-commons
- allure

Installation command used during Phase 9:

```bash
npm install --save-dev --save-exact allure-playwright@3 allure-js-commons@3 allure@3
```

Installed package versions are recorded in package.json and package-lock.json.

Verify installed dependencies:

```bash
npm ls allure-playwright allure-js-commons allure
```

Verify Allure CLI:

```bash
npx allure --version
```

## 6. Reporter Configuration

Configuration source:

`playwright.config.ts`

Reporter configuration excerpt:

```typescript
reporter: [
  ['line'],
  [
    'html',
    {
      outputFolder: 'playwright-report',
      open: 'never',
    },
  ],
  [
    'json',
    {
      outputFile: 'test-results/run-summary.json',
    },
  ],
  [
    'allure-playwright',
    {
      resultsDir: 'allure-results',
      detail: false,
      suiteTitle: true,
      globalLabels: [
        {
          name: 'epic',
          value: 'SauceDemo E-commerce',
        },
        {
          name: 'layer',
          value: 'UI',
        },
      ],
    },
  ],
],
```

The full configuration additionally provides runtime environment information.

## 7. Private Allure Configuration

File:

`allurerc.mjs`

```javascript
export default {
  name: 'SauceDemo E-commerce Automation Report',

  output: './allure-report',

  historyPath: './allure-history.jsonl',

  appendHistory: true,

  plugins: {
    awesome: {
      options: {
        reportName: 'SauceDemo E-commerce E2E Test Automation',

        reportLanguage: 'en',

        singleFile: false,

        groupBy: [
          'epic',
          'feature',
          'story',
        ],
      },
    },
  },

  categories: {
    rules: [
      {
        name: 'Execution Timeouts',
        matchers: {
          statuses: ['failed', 'broken'],
          message: /timeout|timed out/i,
        },
      },
      {
        name: 'Unexpected Test Failures',
        matchers: {
          statuses: ['failed'],
        },
      },
      {
        name: 'Broken Test Executions',
        matchers: {
          statuses: ['broken'],
        },
      },
    ],
  },
};
```

## 8. Generated Reporting Files

| Path | Responsibility |
|---|---|
| playwright-report/ | Native HTML report |
| test-results/run-summary.json | JSON execution summary |
| allure-results/ | Raw Allure results |
| allure-report/ | Generated private Allure report |
| allure-history.jsonl | Private execution history |

Generated outputs are excluded from version control.

## 9. Automatic Reporting Metadata

File:

`reporting/allureMetadata.ts`

The metadata module extracts scenario identifiers from existing test titles.

It applies business grouping and reporting labels automatically.

Reporting information includes:

- Epic.
- Feature.
- Story.
- Severity.
- Scenario identifier.
- Browser project.
- Known defect identifier.
- Known defect links.
- Known defect tags.

## 10. Business Feature Mapping

| Prefix | Feature |
|---|---|
| AUTH | Authentication |
| INV | Inventory and Sorting |
| PD | Product Details |
| CART | Shopping Cart |
| CI | Checkout Information |
| CO | Checkout Overview and Completion |
| MENU | Menu and Navigation |
| DEF | Known Defect Detection |
| SETUP | Framework Setup |

Existing scenario identifiers are preserved.

## 11. Severity Mapping

| Severity | Business Scenarios |
|---|---:|
| Blocker | 2 |
| Critical | 39 |
| Normal | 4 |
| Total | 45 |

Blocker scenarios:

- AUTH-001
- CO-006

Normal scenarios:

- AUTH-008
- INV-003
- MENU-001
- MENU-003

The remaining business scenarios are Critical.

Authentication setup is classified separately as Critical.

Test importance is not equivalent to application defect severity.

## 12. Browser Metadata

The browserProject label identifies the Playwright project associated with each execution.

Configured projects:

- setup
- chromium
- firefox
- webkit
- chromium-authenticated
- firefox-authenticated
- webkit-authenticated

This metadata supports browser-specific execution analysis.

## 13. Automatic Fixture

Source:

`fixtures/testFixtures.ts`

The automatic metadata fixture applies reporting information before business test execution.

```typescript
allureMetadata: [
  async ({}, use, testInfo) => {
    await applyAllureMetadata(testInfo);
    await use();
  },
  {
    auto: true,
  },
],
```

The existing ten custom fixtures were preserved.

The reporting fixture increased the total custom fixture count to eleven.

## 14. Known Defect Metadata

| Bug ID | Scenario | Description |
|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart |

Known defect scenarios include:

- known-defect tag.
- bugId label.
- Associated defect documentation link.
- Expected-failure description.

Known defects retain correct business assertions.

## 15. Evidence Attachments

Private reporting preserves available intentional attachments.

Examples:

- Generated Customer Data.
- Expected Order Summary.
- Product Image Comparison.
- Problem User Inventory Screenshot.
- Add to Cart Defect Comparison.
- Before and after add-to-cart screenshots.
- Cart contents after the add attempt.

Playwright also preserves configured failure screenshots, traces and videos when available.

## 16. Expected Failure Strategy

Conditional expected failures represent confirmed application defects.

The expected-failure strategy does not remove business assertions.

The private reporting layer preserves defect metadata and evidence.

The raw Playwright JSON report provides structured expected and actual execution statuses.

A successful runner outcome does not establish that the application is defect-free.

## 17. Local Reporting Verification

File:

`scripts/verify-allure.cjs`

Command:

```bash
npm run allure:verify
```

The utility validates the complete local regression baseline.

It expects full scenario coverage without retries.

Expected baseline:

| Metric | Required Result |
|---|---:|
| Business Scenarios | 45 |
| Total Executions | 136 |
| Normal Passes | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Raw Allure Result Files | 136 |
| Metadata-Complete Results | 136 |

## 18. CI Reporting Verification

File:

`scripts/verify-ci.cjs`

Command:

```bash
npm run ci:verify
```

The CI utility validates scenario and browser execution identities.

It distinguishes configured executions from retry attempts.

Flaky outcomes and unexpected results are rejected.

Additional raw Allure result files are permitted when attributable to configured retry behavior and consistent with the acceptance policy.

## 19. Cleanup Strategy

File:

`scripts/clean-allure.cjs`

Command:

```bash
npm run allure:clean
```

The cleanup utility removes:

- allure-results/
- allure-report/

The private Allure history file is preserved.

The standard full reporting command runs cleanup before executing the complete regression.

## 20. Reporting Commands

| Command | Purpose |
|---|---|
| npm run report | Open native HTML report |
| npm run allure:clean | Clean private generated reporting directories |
| npm run test:allure | Execute regression with clean Allure results |
| npm run allure:generate | Generate private report |
| npm run allure:open | Open private report |
| npm run allure:report | Generate and open private report |
| npm run allure:verify | Validate local regression |
| npm run ci:verify | Validate retry-aware CI results |
| npm run report:public | Generate sanitized public report |

## 21. Recommended Local Workflow

```bash
npm run typecheck
npm run test:allure
npm run allure:verify
npm run ci:verify
npm run allure:generate
npm run report:public
```

Open the private report:

```bash
npm run allure:open
```

Open the public report on Windows:

```powershell
Start-Process (Resolve-Path "test-results/pages-site/index.html").Path
```

## 22. Technical Issue - Reporting Metadata

| Field | Details |
|---|---|
| Issue ID | TECH-REP-001 |
| Error | TS2367 |
| File | reporting/allureMetadata.ts |
| Cause | Comparison between distinct enum members |
| Resolution | Return the intended severity directly |

The correction did not use forced casts, any or TypeScript error suppression.

This was an implementation issue rather than an application defect.

Phase 11 TypeScript verification completed successfully.

## 23. Generated File Security

Excluded generated paths include:

- node_modules/
- playwright/.auth/
- playwright-report/
- test-results/
- allure-results/
- allure-report/
- allure-history.jsonl
- Environment files.

Authentication storage state is not committed.

Raw private reporting evidence requires security review before external exposure.

## 24. Phase 9 Reporting Verification

Phase 9 introduced Allure reporting, automatic metadata and local result verification.

The project owner confirmed reporting review, commit and release.

The exact successful Phase 9 execution duration and complete raw result contents were not independently recorded.

The previously established regression scope remained unchanged.

## 25. Phase 10 Reporting Integration

GitHub Actions introduced:

- Automated regression.
- Retry-aware quality gate.
- Automatic Allure generation.
- Private report artifacts.
- Raw execution evidence.
- GitHub Actions execution summary.
- Current history artifact upload.

Phase 10 remote verification was confirmed by the project owner.

## 26. Reporting Architecture Decisions

| Alternative | Decision |
|---|---|
| Replace Playwright HTML completely | Rejected |
| Retain both visual reports | Selected |
| Manually add metadata to every test | Rejected |
| Centralized automatic metadata | Selected |
| Commit generated reports | Rejected |
| Independent JSON result verification | Selected |
| Retry-aware CI verification | Selected |

## 27. Phase 11 - Public Reporting

A separate reporting configuration and public result builder were introduced.

Files:

- allure.public.config.mjs
- scripts/build-public-report.cjs

The existing private Allure configuration remains unchanged.

## 28. Public Reporting Configuration

File:

`allure.public.config.mjs`

```javascript
export default {
  name: 'SauceDemo Public Automation Report',

  output: './test-results/public-allure-report',

  historyPath: './test-results/public-allure-history.jsonl',

  appendHistory: true,

  plugins: {
    awesome: {
      options: {
        reportName: 'SauceDemo E-commerce E2E Automation',

        reportLanguage: 'en',

        singleFile: true,

        groupBy: [
          'epic',
          'feature',
          'story',
          'browserProject',
        ],
      },
    },
  },

  categories: {
    rules: [
      {
        name: 'Known Application Defects',
        matchers: {
          statuses: ['failed'],
          message: /Expected failure: BUG-/i,
        },
      },
      {
        name: 'Unexpected Test Failures',
        matchers: {
          statuses: ['failed'],
        },
      },
      {
        name: 'Broken Test Executions',
        matchers: {
          statuses: ['broken'],
        },
      },
    ],
  },
};
```

## 29. Private and Public Report Comparison

| Configuration | Private Report | Public Report |
|---|---|---|
| Configuration | allurerc.mjs | allure.public.config.mjs |
| Source | Raw Allure results | Sanitized execution results |
| Raw Attachments | Available | Excluded |
| Debugging Evidence | Available | Excluded |
| History | Private JSONL | Public JSONL |
| Output | Multi-file report | Single HTML report |
| Distribution | Restricted artifacts | GitHub Pages |

## 30. Public Result Builder

The public result builder uses Playwright JSON execution data.

It validates expected execution identities and final outcomes.

Public result objects use approved scenario metadata.

Stable history identifiers are generated from scenario IDs and browser project names.

Original test titles, error stacks and attachments are not directly copied.

## 31. Verified Public Report Metrics

| Metric | Result |
|---|---:|
| Public Result Files | 136 |
| Normal Passes | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Raw Attachments Copied | 0 |
| Raw Credentials Copied | 0 |
| Pages Output Files | 2 |

The public report contains 135 business executions and one authentication setup execution.

## 32. Persistent Allure History

Private history:

`allure-history.jsonl`

Public history:

`test-results/public-allure-history.jsonl`

Combined history artifact:

`allure-history-state-v1`

Requested retention:

90 days.

| History | Run 9 | Run 10 |
|---|---:|---:|
| Private | 1 | 2 |
| Public | 1 | 2 |

Previous history restoration was successfully verified between independent workflow runs.

History continuity depends on artifact availability.

## 33. Expected Failure Presentation

The public report retains six failed application executions.

BUG-001 and BUG-002 each appear across Chromium, Firefox and WebKit.

The custom CI quality gate passes because these outcomes match the expected-failure strategy.

Allure displays a Report failed banner because six raw test statuses remain failed.

The report percentage indicator is not the normal application pass rate.

No known application defect is artificially converted into a normal passed result.

## 34. Public Reporting Security

Public reports exclude source credentials, authentication state, customer inputs, original error stacks and raw attachments by construction.

The generator uses approved scenario metadata.

Selected build information may still be included by the reporting engine.

Complete debugging evidence remains restricted while the repository is private.

Security review is limited to the inspected output.

## 35. Public Deployment

GitHub Pages deployment is controlled using:

`PUBLISH_PUBLIC_REPORT`

The deployment job requires successful regression and reporting.

Run 10 successfully deployed the public report.

Live report:

https://shaddy007.github.io/saucedemo-playwright-automation/

## 36. Verified Remote Results

| Metric | Run 9 | Run 10 |
|---|---:|---:|
| Total Executions | 136 | 136 |
| Normal Passes | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Flaky Tests | 0 | 0 |
| Duration | 6m 45s | 8m 21s |
| Quality Gate | Passed | Passed |
| Pages Deployment | Skipped | Success |

## 37. Limitations

- Generated reports reflect the executed scenario scope.
- A successful quality gate does not prove that the application is defect-free.
- Expected failures remain visible in the public report.
- Private and public history depend on artifact availability.
- Reprocessing the same raw results is not an independent regression.
- Public reporting intentionally excludes detailed debugging evidence.
- Future reporting changes require renewed security review.

## 38. Documentation References

- [GitHub Pages Reporting](pages-reporting.md)
- [CI/CD Architecture](ci-cd.md)
- [Framework Architecture](framework-architecture.md)
- [Test Coverage](test-coverage.md)

---

**Latest Milestone:** Phase 11

**Reporting Engine:** Allure Report 3.33.0

**Public Report Deployment:** Verified

**Persistent History:** Verified

**Target Release:** v1.4.0

**Next Milestone:** Docker Integration
