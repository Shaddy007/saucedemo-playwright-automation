# Test Reporting Architecture

## 1. Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Test Automation |
| Automation Framework | Playwright |
| Programming Language | TypeScript |
| Reporting Framework | Allure Report 3 |
| Milestone | Phase 9 - Reporting Integration |
| Target Version | v1.2.0 |
| Implementation Status | Completed |
| Local Verification | User-confirmed |

## 2. Reporting Objectives

- Provide professional automation execution reports.
- Preserve Playwright's built-in debugging capabilities.
- Organize tests by business features.
- Display scenario identifiers and test severity.
- Identify browser-specific executions.
- Preserve screenshots, videos, steps and attachments.
- Maintain known application defect traceability.
- Support historical execution analysis.
- Distinguish expected failures from normal passes.
- Prepare the framework for CI/CD report publishing.

## 3. Reporting Architecture

```mermaid
flowchart TD
    A[Playwright Test Runner] --> B[Automatic Metadata Fixture]
    B --> C[Business Test Execution]
    C --> D[Line Reporter]
    C --> E[HTML Reporter]
    C --> F[JSON Reporter]
    C --> G[Allure Reporter]
    F --> H[Execution Verification Utility]
    G --> I[Allure Raw Results]
    I --> J[Allure CLI]
    J --> K[Interactive Allure Report]
    J --> L[Execution History]
```

## 4. Configured Reporters

| Reporter | Responsibility | Output |
|---|---|---|
| Line | Terminal execution feedback | Terminal |
| HTML | Native Playwright debugging report | playwright-report/ |
| JSON | Machine-readable execution results | test-results/run-summary.json |
| Allure | Business-oriented test reporting | allure-results/ |

Multiple reporters operate during the same execution.

The Allure CLI processes raw results to generate
the interactive report.

## 5. Reporting Dependencies

| Package | Responsibility |
|---|---|
| allure-playwright | Collect Playwright execution results |
| allure-js-commons | Apply reporting metadata |
| allure | Generate and serve Allure 3 reports |

Exact installed package versions are maintained
in package.json and package-lock.json.

Allure Report 3 uses a Node.js-based CLI and does
not require a separate Java installation.

## 6. Reporting File Structure

```text
reporting/
    allureMetadata.ts

scripts/
    clean-allure.cjs
    verify-allure.cjs

allurerc.mjs
playwright.config.ts
fixtures/testFixtures.ts
```

Generated artifacts:

```text
allure-results/
allure-report/
allure-history.jsonl
playwright-report/
test-results/
```

Generated reporting artifacts are excluded
from Git version control.

## 7. Automatic Reporting Metadata

File:

`reporting/allureMetadata.ts`

Main responsibilities:

- Extract scenario identifiers from test titles.
- Map scenario prefixes to business features.
- Generate story names from test titles.
- Assign test severity.
- Record browser project labels.
- Identify known application defects.
- Link defect scenarios to bug documentation.

The framework uses centralized metadata mapping
instead of repeating Allure API calls inside
every business test.

## 8. Automatic Fixture

File:

`fixtures/testFixtures.ts`

The existing custom fixtures are preserved.

An additional automatic fixture applies
reporting metadata before business execution.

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

The automatic fixture does not need to be
explicitly requested by individual tests.

Total custom fixtures: 11.

## 9. Business Feature Mapping

| Prefix | Feature | Scenarios |
|---|---|---:|
| AUTH | Authentication | 8 |
| INV | Inventory and Sorting | 7 |
| PD | Product Details | 5 |
| CART | Shopping Cart | 6 |
| CI | Checkout Information | 6 |
| CO | Checkout Overview and Completion | 6 |
| MENU | Menu and Navigation | 5 |
| DEF | Known Defect Detection | 2 |
| Total | | 45 |

Authentication storage-state setup is classified
separately from business scenarios.

## 10. Test Severity Strategy

| Severity | Business Scenarios |
|---|---:|
| Blocker | 2 |
| Critical | 39 |
| Normal | 4 |
| Total | 45 |

### Blocker Scenarios

- AUTH-001
- CO-006

### Normal Scenarios

- AUTH-008
- INV-003
- MENU-001
- MENU-003

Remaining business scenarios are classified
as Critical under the current mapping.

This classification represents the current
test importance policy.

Test severity must not be confused with
application defect severity.

The mapping may be refined through future
risk-based test planning.

## 11. Reporting Labels

| Label | Purpose |
|---|---|
| epic | Overall application grouping |
| feature | Business module |
| story | Individual business behavior |
| severity | Test importance |
| scenarioId | Existing scenario identifier |
| browserProject | Playwright project |
| bugId | Known application defect identifier |
| tag | Test categorization |
| layer | UI automation classification |

Existing smoke, regression, negative, e2e
and defect tags remain available.

## 12. Cross-Browser Reporting

| Browser | Standard Project | Authenticated Project |
|---|---|---|
| Chromium | chromium | chromium-authenticated |
| Firefox | firefox | firefox-authenticated |
| WebKit | webkit | webkit-authenticated |

Browser project labels provide traceability
between business scenarios and browser-specific
execution results.

## 13. Test Steps and Evidence

Existing Playwright test steps are preserved.

Supported evidence includes:

- Business test steps.
- Failure screenshots.
- Failure videos.
- Generated customer data.
- Expected order summaries.
- Product image comparisons.
- Cart behavior comparisons.
- Known defect screenshots.

The native Playwright HTML report remains
available for detailed debugging and trace access.

The Allure reporter uses detail: false to reduce
unnecessary low-level reporting noise.

## 14. Known Defect Reporting

| Bug ID | Test ID | Description |
|---|---|---|
| BUG-001 | DEF-001 | Incorrect inventory product images |
| BUG-002 | DEF-002 | Bolt T-Shirt cannot be added to cart |

Known defect scenarios include:

- A known-defect tag.
- A bug identifier.
- A defect documentation link.
- A descriptive explanation.
- Existing application comparison evidence.

Defect documentation:

- [BUG-001](bug-reports/BUG-001.md)
- [BUG-002](bug-reports/BUG-002.md)

The existing expected-failure strategy remains
unchanged.

Known defects are not skipped or considered
correct application behavior.

## 15. Expected Failure Interpretation

A successful Playwright execution outcome does
not always indicate correct application behavior.

The configured baseline includes standard
functional tests and expected defect failures.

| Execution Classification | Baseline Count |
|---|---:|
| Normal business passes | 129 |
| Authentication setup | 1 |
| Expected defect failures | 6 |
| Total successful outcomes | 136 |
| Confirmed unique application defects | 2 |

Expected failures must remain distinguishable
from normal application passes.

Allure status presentation can differ from the
underlying Playwright expected-failure semantics.

The independent JSON verification utility
provides additional outcome validation.

## 16. Independent Reporting Verification

File:

`scripts/verify-allure.cjs`

The script reads:

- Playwright JSON execution results.
- Allure raw result files.

It evaluates:

- Unique business scenario count.
- Total test execution count.
- Normal passes.
- Expected failures.
- Unexpected or unclassified outcomes.
- Cross-browser defect execution coverage.
- Allure result file count.
- Metadata availability.
- Known defect labels.

Full local regression acceptance criteria:

| Metric | Required Baseline |
|---|---:|
| Unique business scenarios | 45 |
| Total executions | 136 |
| Normal passes including setup | 130 |
| Expected defect failures | 6 |
| Other outcomes | 0 |
| Allure result files | 136 |
| Results with required metadata | 136 |
| Known defect results | 6 |

The verification script is designed for the
complete local regression without retries.

Filtered test runs and CI retries require
different result-count expectations.

## 17. Execution History

File:

`allure-history.jsonl`

History configuration is maintained in:

`allurerc.mjs`

The history file is preserved across independent
report-producing executions.

Old raw results are cleaned before each new
Allure regression execution.

Repeated report generation from the same raw
results should not be used to simulate history.

Meaningful trend analysis requires multiple
independent execution cycles.

## 18. Report Cleanup Utility

File:

`scripts/clean-allure.cjs`

The cleanup utility removes:

- allure-results/
- allure-report/

The execution history file is preserved.

The utility uses Node.js filesystem APIs
to support cross-platform execution.

## 19. Reporting Commands

| Command | Purpose |
|---|---|
| npm run allure:clean | Clean generated report directories |
| npm run test:allure | Execute a clean full regression |
| npm run allure:generate | Generate the Allure report |
| npm run allure:open | Open the Allure report |
| npm run allure:verify | Verify complete regression outcomes |
| npm run allure:report | Generate and open the report |
| npm run report | Open the Playwright HTML report |

## 20. Recommended Reporting Workflow

### Step 1 - TypeScript Validation

```powershell
npm run typecheck
```

### Step 2 - Test Discovery

```powershell
npm run test:list
```

### Step 3 - Complete Regression

```powershell
npm run test:allure
```

### Step 4 - Outcome Verification

```powershell
npm run allure:verify
```

### Step 5 - Report Generation

```powershell
npm run allure:generate
```

### Step 6 - Open Report

```powershell
npm run allure:open
```

### Step 7 - Dependency Audit

```powershell
npm run audit:deps
```

## 21. Technical Issue - TypeScript Enum Comparison

| Field | Details |
|---|---|
| Issue ID | TECH-REP-001 |
| File | reporting/allureMetadata.ts |
| Error Code | TS2367 |
| Category | TypeScript compilation |
| Status | Resolved, user-confirmed |

### Root Cause

The initial severity function compared two
distinct enum values:

```typescript
Severity.CRITICAL === Severity.NORMAL
```

The comparison could never evaluate to true.

TypeScript identified the comparison as
unintentional because the enum values did
not overlap.

### Resolution

```typescript
function getSeverity(scenarioId: string): Severity {
  if (criticalScenarios.has(scenarioId)) {
    return Severity.BLOCKER;
  }

  if (normalScenarios.has(scenarioId)) {
    return Severity.NORMAL;
  }

  return Severity.CRITICAL;
}
```

The unnecessary comparison was removed.

No type-check suppression or unsafe type
conversion was introduced.

## 22. Reporting Security

Generated reports may contain screenshots,
execution metadata and synthetic customer data.

The following artifacts must not be committed
directly to the source repository:

- allure-results/
- allure-report/
- allure-history.jsonl
- playwright-report/
- test-results/
- playwright/.auth/
- node_modules/

Authentication storage state must remain private.

Defect links currently point to repository
documentation and require repository access.

Public report publishing requires a separate
review of evidence and sensitive information.

## 23. Architecture Decisions

| Alternative | Decision |
|---|---|
| HTML reporting only | Retained but extended |
| Replace HTML with Allure | Rejected |
| Allure Report 2 | Not selected |
| Global Allure installation | Rejected |
| Manual metadata in every test | Rejected |
| Automatic reporting fixture | Selected |
| Centralized metadata mapping | Selected |
| Independent JSON verification | Selected |
| Commit generated report artifacts | Rejected |

## 24. Verification Status

The project owner confirmed completion of the
reporting implementation, local verification
and manual report inspection.

The previously verified Phase 8 baseline
contained 45 business scenarios and 136
successful Playwright execution outcomes.

Phase 9 retains the same planned functional scope.

Detailed Phase 9 terminal output and dashboard
screenshots are not included in this document.

The result counts in Section 16 represent the
configured full-regression acceptance criteria.

## 25. Limitations

- Individual Phase 9 result files were not independently reviewed.
- Exact execution duration is not recorded here.
- No new dependency vulnerability count is claimed without audit evidence.
- Historical trends require multiple independent executions.
- The verification utility assumes a full local regression.
- Expected-failure reporting requires careful interpretation.
- The current severity mapping is a project-specific policy.
- Repository documentation links require appropriate access.
- Automated report publishing remains a future milestone.

## 26. Future Improvements

- GitHub Actions automated execution.
- CI-compatible result verification.
- Report artifact upload.
- Historical report persistence in CI.
- GitHub Pages report publishing.
- Docker-based execution.
- Final portfolio documentation.

---

**Milestone:** Phase 9 - Allure Reporting Integration

**Implementation Status:** Completed

**Local Verification:** User-confirmed

**Business Scenarios:** 45

**Target Release:** v1.2.0

**Next Milestone:** Phase 10 - GitHub Actions CI/CD
