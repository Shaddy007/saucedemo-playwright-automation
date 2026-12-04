const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, content) => fs.writeFileSync(path.join(root, file), content.trimEnd() + '\n', 'utf8');
const check = (condition, message) => { if (!condition) throw new Error(message); };
const browsers = ['chromium', 'firefox', 'webkit'];
const moduleCounts = { AUTH: 8, INV: 7, PD: 5, CART: 6, CI: 6, CO: 6, MENU: 5, DEF: 2 };
const expectedIds = Object.entries(moduleCounts).flatMap(([prefix, count]) =>
  Array.from({ length: count }, (_, i) => `${prefix}-${String(i + 1).padStart(3, '0')}`));
const defects = { 'DEF-001': 'BUG-001', 'DEF-002': 'BUG-002' };
const coverageFile = 'docs/test-coverage.md';
const summaryOnly = process.argv.includes('--summary-only');
const publish = process.argv.includes('--published');

function loadEvidence() {
  const data = JSON.parse(read('test-results/run-summary.json'));
  check(Array.isArray(data.suites), 'Missing Playwright suites.');
  check(Array.isArray(data.errors) && data.errors.length === 0, 'Global Playwright errors exist.');
  const records = new Map();
  function visit(suite) {
    for (const spec of suite.specs || []) {
      for (const test of spec.tests || []) {
        const project = test.projectName;
        const id = project === 'setup' ? 'SETUP' : spec.title.match(/^([A-Z]+-\d{3})\s*\|/)?.[1];
        check(id === 'SETUP' || expectedIds.includes(id), 'Unknown execution identity.');
        if (id === 'SETUP') {
          check(spec.title === 'Authenticate standard user', 'Unexpected setup title.');
        } else {
          const allowed = browsers.map(b => /^(AUTH|DEF)-/.test(id) ? b : `${b}-authenticated`);
          check(allowed.includes(project), 'Unexpected browser project.');
        }
        const status = defects[id] ? 'failed' : 'passed';
        check(test.status === 'expected' && test.expectedStatus === status, 'Unexpected outcome classification.');
        check(Array.isArray(test.results) && test.results.length === 1, 'Missing attempt or retry detected.');
        check(test.results[0].status === status && test.results[0].retry === 0, 'Unexpected attempt status.');
        const key = `${id}:${project}`;
        check(!records.has(key), 'Duplicate execution identity.');
        records.set(key, status === 'passed' ? 'Pass' : `Expected failure (${defects[id]})`);
      }
    }
    for (const child of suite.suites || []) visit(child);
  }
  for (const suite of data.suites) visit(suite);
  check(records.size === 136 && records.has('SETUP:setup'), 'Expected 136 unique executions including setup.');
  for (const id of expectedIds) for (const b of browsers) {
    const project = /^(AUTH|DEF)-/.test(id) ? b : `${b}-authenticated`;
    check(records.has(`${id}:${project}`), 'Required execution missing.');
  }
  const normal = [...records.values()].filter(s => s === 'Pass').length;
  check(normal === 130, 'Normal-pass baseline changed.');
  const stats = data.stats || {};
  check(stats.expected === 136 && stats.unexpected === 0 && stats.flaky === 0 && stats.skipped === 0, 'Playwright aggregate baseline changed.');
  const start = new Date(stats.startTime);
  check(Number.isFinite(start.getTime()) && Number.isFinite(stats.duration) && stats.duration >= 0, 'Invalid run timing.');
  return { records, date: start.toISOString(), seconds: (stats.duration / 1000).toFixed(1) };
}

function metrics(e) {
  return `| Metric | Observed result |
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
| Duration (seconds) | ${e.seconds} |`;
}

function generate(e) {
  const coverage = read(coverageFile);
  const reqs = new Map();
  for (const match of coverage.matchAll(/^\|\s*(REQ-[A-Z]+-\d{3})\s*\|\s*([^|\r\n]+)\|\s*([A-Z]+-\d{3})\s*\|/gm)) {
    const [, requirement, description, id] = match;
    if (!expectedIds.includes(id)) continue;
    const entry = [requirement, description.trim()];
    if (reqs.has(id)) check(JSON.stringify(reqs.get(id)) === JSON.stringify(entry), 'Conflicting requirement mapping.');
    reqs.set(id, entry);
  }
  check(reqs.size === 45, 'Coverage document must contain all 45 scenario mappings.');
  const uniqueRequirements = new Set([...reqs.values()].map(r => r[0]));
  check(uniqueRequirements.size === 43, 'Expected 43 distinct mapped requirements.');
  const rows = expectedIds.map(id => {
    const [req, description] = reqs.get(id);
    const states = browsers.map(b => e.records.get(`${id}:${/^(AUTH|DEF)-/.test(id) ? b : `${b}-authenticated`}`));
    return `| ${req} | ${description} | ${id} | ${states.join(' | ')} |`;
  }).join('\n');
  const incident = `# TECH-PERF-002 — CART-006 Parallel Execution Stability

## Status
Resolved for the verified Phase 13 native regression. Long-term stability and the underlying system-level cause are not established by these observations. This is an automation technical incident, not a third confirmed SauceDemo application defect.

## Environment and symptoms
CART-006 validates Continue Shopping navigation, adding another item, reopening the cart, reloading, and verifying persistence in inventory. On Windows, WebKit failed during six-worker runs: the regression-tagged suite recorded 129 expected outcomes and one failure; the full suite recorded 135 expected outcomes and one failure. The observed errors included the 30-second test timeout and a five-second page-title assertion timeout. The prior page title could remain visible after the expected route changed.

## Investigation and verification history
These incident observations were recorded from the developer's terminal outputs and trace investigation on December 4, 2026. They are historical evidence, not metrics automatically recomputed by this generator.

| Stage | Workers | CART-006 passed | CART-006 failed | Total including setup | Duration |
|---|---:|---:|---:|---:|---|
| Isolated WebKit baseline | 1 | 5 | 0 | 6 | 36.1 s |
| Parallel baseline | 6 | 4 | 6 | 11 | 46.1 s |
| Re-run before fix was applied | 6 | 4 | 6 | 11 | 55.9 s |
| First synchronization update | 6 | 8 | 2 | 11 | 1.1 min |
| Final synchronization update | 6 | 10 | 0 | 11 | 1.2 min |

The two remaining failures after the first update occurred while reopening the cart: expected Your Cart, received Products. No retries were used in the stability tests. The final native cross-browser suite then completed all 136 expected outcomes in approximately 3.0 minutes with six workers; the CI and Allure verifiers passed. The exact current validated run duration is recorded separately in the [Execution Summary](test-execution-summary.md).

## Resolution
Only tests/cart/cart.spec.ts, scenario CART-006, was changed for this incident. A scenario-specific test.setTimeout(60_000) provides a budget for multi-stage validation. Two condition-based inventory title checks and three cart title checks use a 15,000 ms timeout after navigation or reload. The expected texts remain Products and Your Cart. Existing URL, product, quantity, price, badge and persistence checks were retained. Global timeout and assertion settings, six-worker capability, scenario IDs and the known-defect policy were preserved.

## Diagnosis and limitations
High concurrency reproduced the issue, while single-worker repetitions passed. Delayed UI readiness and an insufficient overall scenario budget were observed. CPU or memory contention, browser internals and application latency were not independently isolated. No fixed sleep, click retry, direct navigation bypass, assertion removal or expected-failure suppression was introduced. The final observed pass rate is evidence of mitigation, not proof that intermittent failures can never recur.

## Prevention and evidence handling
Retain the targeted conditions, monitor future cross-browser runs, and investigate changed failure signatures before extending timeouts. Raw traces, videos and screenshots are private debugging evidence and must not be published. The local fix commit was confirmed by the repository owner; final remote CI, Docker rerun and public release are separate gates.
`;
  const links = `- [Test Plan](docs/test-plan.md)\n- [Requirements Traceability Matrix](docs/requirements-traceability-matrix.md)\n- [Test Execution Summary](docs/test-execution-summary.md)\n- [Defect Summary](docs/defect-summary.md)\n- [TECH-PERF-002 Incident](docs/TECH-PERF-002.md)\n- [Detailed Test Coverage](docs/test-coverage.md)\n- [Architecture](docs/framework-architecture.md)\n- [CI/CD](docs/ci-cd.md)\n- [Reporting](docs/reporting.md)\n- [Pages Reporting](docs/pages-reporting.md)\n- [Docker Integration](docs/docker.md)\n- [Public Release Controls](docs/portfolio-publication.md)`;
  const publicStatus = publish ? 'Public repository and report access confirmed by repository owner' : 'Release candidate; public verification pending';
  const publication = `# Portfolio Publication and Security Controls

## Status
${publicStatus}. Target release: v2.0.0. Automated scanning and owner review are required before visibility changes. This document is not a security certification.

## Public-safe CI (Phase 14)
The remote workflow retains cross-browser execution, the CI quality gate and sanitized Allure publication. It does not upload Playwright HTML, raw Allure results, private Allure reports, mixed history or raw execution logs. Raw command output remains in the ephemeral runner workspace; failure details are investigated locally or with Docker. The private report may be generated on the runner for verification but is not published. GitHub infrastructure and approved aggregate logs remain visible.

Public history uses the separate artifact \`allure-public-history-v2\` (requested retention 90 days). Legacy combined private/public history stays in an offline private archive. A fresh public history series is intentional unless an individually reviewed legacy public history is separately migrated. No automatic legacy import is performed. History continuity is bounded by artifact availability. Never re-run legacy workflows on historical refs after publication.

## Owner review checklist
- Fetch and inspect all remote branches and tags, tracked paths and reachable Git history.
- Run dependency audit and secret scans of the current tracked source and Git history. Investigate every finding; published SauceDemo demo credentials are not real secrets.
- Review source, documentation, commit metadata, issues, pull requests, release assets, packages, Actions logs and artifact contents for private data.
- Back up historic private Actions runs, artifacts and history outside the repository. Remove unapproved historical runs/artifacts before changing visibility; deletion is irreversible.
- Verify new public-safe workflow while private. Review its logs and every published artifact; check public report contents including history. No raw private artifacts should be present.
- Change repository visibility only after review passes. Re-run the current workflow and verify public report and repository access signed out.
- Enable appropriate security features and fork approval controls; do not expose secrets to untrusted PRs.
- Release only the reviewed commit; never attach private reports, screenshots, storage state, or raw evidence to the release.

## Residual limitations
A clean secret scan is not proof of complete security. Test coverage is limited to the documented demo application; Docker and remote CI use different Node.js runtimes. Local and Docker history are independent of public CI history. Historical documents describe their original milestone; this document supersedes their former remote artifact and history policies.
`;
  const plan = `# Test Plan\n\n## Objective\nValidate the documented SauceDemo e-commerce workflows through repeatable UI automation and traceable regression evidence.\n\n## Scope\nAuthentication (8), inventory (7), product details (5), cart (6), checkout information (6), checkout overview/completion (6), menu/navigation (5), and known defect detection (2): 45 scenarios. Out of scope: registration, real payments, account recovery, API testing, penetration testing, load testing and exhaustive device coverage.\n\n## Approach\nPositive, negative, smoke, regression, end-to-end and known-defect tests; Playwright TypeScript, POM, fixtures, reusable assertions/workflows, JSON data, Faker synthetic inputs, storage state and independent contexts. Chromium, Firefox and WebKit; local parallel capability and one worker in CI/Docker.\n\n## Environment and data\nhttps://www.saucedemo.com; supported Node.js/npm and Playwright browser binaries, or the lockfile-matched official Docker image. Public demo users only, synthetic customer data, and the checked-in product baseline.\n\n## Entry criteria\nApplication accessible, dependencies installed from lockfile, typecheck passed, approved test data, correct browser versions, 136 discovered executions, and no unintended focused/skipped tests.\n\n## Exit criteria\n45 scenarios and 136 executions (including setup), 130 normal passes, six recognized expected defect failures, zero unexpected/flaky/retried/skipped outcomes, complete reporting metadata, successful CI gate and report generation. A changed known defect signature is investigated rather than automatically accepted. Publication requires independent owner security review.\n\n## Execution sequence\nRun typecheck, dependency audit, test discovery, smoke, negative, E2E, defect and regression-tagged suites; run the full suite with fresh Allure results last. Execute ci:verify, allure:verify, generate private and sanitized public reports, and archive private evidence.\n\n## Risks and mitigation\nExternal application changes, browser timing differences, test-data changes, dependency vulnerabilities, output cleanup, and public disclosure. Use stable verified locators, isolated contexts, integer-cent calculations, version matching, separate private backups, and a controlled publication process.\n\n## Deliverables\nTest specifications, detailed coverage, RTM, execution summary, defect reports, Playwright and Allure reports, CI quality gate, Docker workflow and release checklist.\n`;
  const rtm = `# Requirements Traceability Matrix\n\nEvidence start: ${e.date} (UTC).\n\n43 unique requirement identifiers map to 45 business scenarios; two dedicated defect scenarios share existing requirement IDs. Each scenario is executed across three browser engines. Setup is not a business requirement. Coverage is 45/45 planned scenarios, not an assertion that all requirements are satisfied.\n\n| Requirement | Description | Scenario | Chromium | Firefox | WebKit |\n|---|---|---|---|---|---|\n${rows}\n\nSee [Detailed Coverage](test-coverage.md) for steps and historical results.\n`;
  const summary = `# Final Native Test Execution Summary\n\nRun start (UTC): ${e.date}\n\nThis record is generated from the final Playwright JSON report after validating the full execution baseline. The CI and Allure verifiers must also be run separately.\n\n${metrics(e)}\n\nNormal pass proportion including setup: 130/136 = 95.59%. Business executions alone: 129/135 normal passes (95.56%). All expected outcomes were satisfied; six application executions still failed as expected. This is not a defect-free release or a production readiness certificate.\n\n## Technical incident resolution\nCART-006 WebKit parallel stability improved from 4/10 to 8/10 to 10/10 expected scenario outcomes after targeted timeout and bidirectional UI readiness checks. The full native regression and both reporting verifiers passed. See [TECH-PERF-002](TECH-PERF-002.md) for investigation, observed results and limitations.\n\n## Previously verified Docker and remote CI evidence\nDecember 4, 2026: Docker regression 5.2 minutes, 136 executions, 130 normal passes, six expected defects, no retries/flaky/unexpected outcomes, exit code 0, successful artifact export. GitHub Actions run #12 at commit 4b2dbe7 succeeded in 8m 20s, with eight artifacts and successful Pages deployment. These are Phase 12 historical results, not final public workflow results.\n\n## Conclusion\nNative execution baseline verified. Final security audit, public-safe workflow and release verification are separate gates. See [Publication Controls](portfolio-publication.md).\n`;
  const defectSummary = `# Defect Summary\n\nRun start (UTC): ${e.date}\n\n| Bug | Scenario | Requirement | Severity | Priority | Status |\n|---|---|---|---|---|---|\n| [BUG-001](bug-reports/BUG-001.md) | DEF-001 | REQ-INV-003 | Medium (S3) | High (P2) | Open; reproduced on all three browsers |\n| [BUG-002](bug-reports/BUG-002.md) | DEF-002 | REQ-CART-001 | High (S2) | High (P2) | Open; reproduced on all three browsers |\n\nBUG-001: problem_user sees the same incorrect product image for all six inventory products. BUG-002: problem_user cannot add the Bolt T-Shirt to cart. Both are dedicated expected-failure tests, not skipped tests. Six expected failures represent two unique defects, not six distinct defects. No unexpected outcomes were observed in the validated run. This does not rule out other application defects.\n`;
  const readme = `# SauceDemo E-commerce E2E Test Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-1.65.1-45ba4b) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6) ![Docker](https://img.shields.io/badge/Docker-enabled-2496ED) ![CI](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)

A portfolio-oriented UI automation framework validating the documented shopping journey at [SauceDemo](https://www.saucedemo.com).

**[Live sanitized Allure report](https://shaddy007.github.io/saucedemo-playwright-automation/)** | **[GitHub Actions](https://github.com/Shaddy007/saucedemo-playwright-automation/actions/workflows/playwright.yml)**

Release status: ${publicStatus}. Target version: v2.0.0.

## Verified native regression
Run start (UTC): ${e.date}

${metrics(e)}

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
\`\`\`mermaid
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
\`\`\`

## Quick start
Use the CI-supported Node.js version (22.22.2), npm and Git. Repository access is required until public release.
\`\`\`bash
git clone https://github.com/Shaddy007/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
npm ci
npx playwright install
npm run typecheck
npm run test:allure
npm run ci:verify
npm run allure:report
\`\`\`
For supported Linux hosts, use \`npx playwright install --with-deps\` when system dependencies are required.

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
\`\`\`bash
npm run docker:build
npm run docker:test
\`\`\`
The verified Phase 12 image was mcr.microsoft.com/playwright:v1.65.1-noble. The build reads the lockfile. Docker uses CI mode with one worker; native execution supports parallelism. Evidence is exported to test-results/docker-evidence/. Back it up outside test-results before subsequent native runs. Phase 12 Docker regression and remote CI both succeeded.

## Reporting and security
Private reports and raw evidence are local or exported from Docker, not public CI artifacts. The public-safe workflow publishes only approved aggregate information and sanitized Allure outputs; public history is stored separately. Public sanitization is not an exhaustive security audit. See the publication controls for the transition from legacy private CI artifacts.

## Reliability improvement
[TECH-PERF-002](docs/TECH-PERF-002.md) documents the observed CART-006 WebKit navigation synchronization issue and the verified mitigation, with all existing checks preserved.

## Known defects
- [BUG-001](docs/bug-reports/BUG-001.md): incorrect inventory images for problem_user.
- [BUG-002](docs/bug-reports/BUG-002.md): Bolt T-Shirt add-to-cart failure for problem_user.

## Documentation
${links}

## Limitations
External demo application; no registration, real payments, account recovery, API, load, penetration or exhaustive device testing. Planned coverage does not imply a defect-free application. Docker and CI Node.js runtimes differ. Public history depends on available artifacts. See detailed documentation for trade-offs.

## Author
[GitHub profile](https://github.com/Shaddy007)
`;
  const changelog = `# Changelog\n\n## v2.0.0 - ${publish ? 'Final release documentation' : 'Release candidate'}\n- Final native execution baseline and scenario-level RTM.\n- CART-006 targeted timeout and bidirectional UI readiness stabilization (TECH-PERF-002).\n- Professional test plan, test execution summary and defect summary.\n- Public-safe CI artifact and log policy.\n- Portfolio README and release controls.\n\n## v1.5.0\nDocker regression and artifact export.\n\n## v1.4.0\nGitHub Pages and persistent Allure history.\n\n## v1.3.0\nGitHub Actions and acceptance gate.\n\n## v1.2.0\nAllure reporting.\n\n## v1.1.0\nShared assertion, workflow and product data refactoring.\n`;
  const note = `> Current release policy: ${publicStatus}. Phase 14 public-safe CI supersedes older remote private artifact and mixed-history descriptions. See [Publication Controls](portfolio-publication.md). Historical results below remain unchanged.`;
  const historyDocs = ['docs/ci-cd.md','docs/framework-architecture.md','docs/reporting.md','docs/pages-reporting.md','docs/docker.md'];
  const updates = historyDocs.map(file => {
    let text = read(file).replace(/^> Current release policy:.*\r?\n(?:\r?\n)?/m, '');
    text = text.replace(/^(# [^\r\n]+)\r?\n/, `$1\n\n${note}\n`);
    return [file, text];
  });
  const marker = '<!-- FINAL-MILESTONE-13-14 -->';
  let revisedCoverage = coverage.split(marker)[0].trimEnd();
  revisedCoverage = revisedCoverage.replace(/^> Current milestone:.*$/m, `> Current milestone: Phase 13–14. ${publicStatus}. Sections 1–25 preserve historical results. Section 26 records the final native run; Section 27 records public release controls.`);
  revisedCoverage += `\n\n${marker}\n\n## 26. Phase 13 - Final Native Regression\n\nRun start (UTC): ${e.date}\n\n${metrics(e)}\n\nSee [Test Plan](test-plan.md), [RTM](requirements-traceability-matrix.md), [Execution Summary](test-execution-summary.md) and [Defect Summary](defect-summary.md).\n\n### 26.1 TECH-PERF-002 - CART-006 Stability\nSix-worker WebKit stability improved from 4/10 to 8/10 to 10/10 scenario outcomes (setup excluded). The final 136-execution native regression and CI/Allure checks passed. Targeted 60-second scenario budget and five 15-second UI readiness assertions preserve all prior checks. See [Technical Incident](TECH-PERF-002.md). The underlying system-level cause remains unconfirmed.\n\n## 27. Phase 14 - Portfolio Publication\n\n${publicStatus}. Target version v2.0.0. See [Publication Controls](portfolio-publication.md).\n`;
  // Complete all parsing and validation before modifying documentation.
  for (const [file, content] of [...updates, [coverageFile, revisedCoverage], ['README.md', readme], ['CHANGELOG.md', changelog], ['docs/test-plan.md', plan], ['docs/requirements-traceability-matrix.md', rtm], ['docs/test-execution-summary.md', summary], ['docs/defect-summary.md', defectSummary], ['docs/TECH-PERF-002.md', incident], ['docs/portfolio-publication.md', publication]]) write(file, content);
  console.log('Final native evidence verified; documentation generated.');
  console.log('45 scenario mappings / 43 unique requirement IDs / 136 executions.');
  console.log('Publication status:', publicStatus);
}
try {
  const evidence = loadEvidence();
  if (summaryOnly) {
    console.log('# SauceDemo CI Execution Summary\n\n**Final execution baseline: PASSED**\n\n' + metrics(evidence));
  } else {
    generate(evidence);
  }
} catch (error) {
  console.error(summaryOnly ? 'Final execution baseline validation failed. Reproduce locally.' : `Final evidence validation failed: ${error.message}`);
  process.exitCode = 1;
}
