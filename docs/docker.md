# Docker Integration

> Current release policy: Public repository and report access confirmed by repository owner. Phase 14 public-safe CI supersedes older remote private artifact and mixed-history descriptions. See [Publication Controls](portfolio-publication.md). Historical results below remain unchanged.

## 1. Project Overview

| Field | Details |
|---|---|
| Project | SauceDemo E-commerce E2E Automation |
| Milestone | Phase 12 |
| Target Release | v1.5.0 |
| Framework | Playwright |
| Language | TypeScript |
| Container Platform | Docker |
| Implementation Status | Verified |
| Execution Date | December 4, 2026 (Bangladesh Time) |

## 2. Objectives

- Provide reproducible containerized automation.
- Reduce host browser installation requirements.
- Match Playwright packages with browser binaries.
- Preserve existing functional test coverage.
- Maintain authentication and test isolation.
- Execute the existing CI quality gate.
- Generate private and sanitized public reports.
- Preserve execution evidence outside containers.
- Propagate unexpected failures to the host.

## 3. Docker Architecture

```mermaid
flowchart TD
    A[Windows Host] --> B[Docker CLI]
    B --> C[Docker Build]
    D[package-lock.json] --> C
    C --> E[Version-Matched Playwright Image]
    E --> F[Automation Framework Image]
    F --> G[Linux Regression Container]
    G --> H[TypeScript Validation]
    H --> I[Test Discovery]
    I --> J[Cross-Browser Regression]
    J --> K[CI Quality Gate]
    J --> L[Private Allure Report]
    K --> M[Sanitized Public Report]
    L --> N[Artifact Export]
    M --> N
    N --> O[Host Evidence Directory]
    O --> P[Container Cleanup]
```

## 4. Implementation Files

| File | Responsibility |
|---|---|
| Dockerfile | Defines the automation image |
| .dockerignore | Restricts the Docker build context |
| scripts/docker-regression.cjs | Manages builds, execution and artifacts |
| package.json | Provides Docker execution commands |
| docs/docker.md | Documents container integration |

## 5. Verified Environment

| Component | Actual Version or Value |
|---|---|
| Docker | 29.9.3 |
| Docker Build | 5457199 |
| Playwright | 1.65.1 |
| Container Node.js | v26.13.1 |
| Container npm | 11.20.0 |
| Container OS | Ubuntu 24.04 Noble |
| Platform | Linux |
| Architecture | x64 |
| CI Mode | true |
| Execution Workers | 1 |
| Configured CI Retries | 2 |
| Actual Retried Tests | 0 |

## 6. Base Image Strategy

The framework uses the official Playwright image from
Microsoft Container Registry.

Verified base image:

```text
mcr.microsoft.com/playwright:v1.65.1-noble
```

Local framework image:

```text
saucedemo-playwright-automation:local
```

The build utility reads the exact Playwright version
from package-lock.json.

The following package versions must match:

- @playwright/test
- playwright
- playwright-core

The build fails when these package versions differ.

The Dockerfile default version is overridden by the
lockfile-based build utility.

The recommended build entry point is:

```bash
npm run docker:build
```

The official image supplies browser binaries,
Linux dependencies and the Node.js runtime.

## 7. Dependency Installation

Application dependencies are installed using:

```bash
npm ci --include=dev
```

The framework does not copy host node_modules into
the image.

Playwright browser downloads are disabled during
dependency installation because the official image
already contains compatible browser binaries.

Package manifests are copied before framework source
files to improve Docker layer caching.

## 8. Container Configuration

| Configuration | Value |
|---|---|
| Working Directory | /app |
| Runtime User | pwuser |
| CI | true |
| Browser Path | /ms-playwright |
| Browser Download | Skipped |
| Init Process | Enabled |
| IPC Mode | Host |
| Privileged Mode | Not enabled |
| Browser Engines | Chromium, Firefox and WebKit |

The container uses the existing Playwright
configuration without replacing functional tests.

The init process helps manage child processes.

Host IPC supports Chromium shared-memory requirements.

The container is intended to test the trusted
SauceDemo demonstration application.

Non-root execution alone does not guarantee complete
browser sandboxing.

## 9. Build Context Security

The Docker ignore configuration excludes everything
by default and allows required framework files.

Excluded information includes:

- Git repository metadata.
- Host node_modules.
- Authentication storage state.
- Environment files.
- Private keys.
- Generated reports.
- Previous execution results.
- Allure history.
- Editor-specific configuration.

Public SauceDemo demonstration credentials remain
part of the required automation test data.

Real credentials must not be embedded in the image.

The allowlist reduces unintended file inclusion but
does not replace a comprehensive security audit.

## 10. Docker Installation Verification

```bash
docker --version
docker info --format '{{.OSType}}'
docker run --rm hello-world
```

The expected container platform is Linux.

Docker Desktop must be running before executing
framework Docker commands.

## 11. Docker Image Build

```bash
npm run docker:build
```

The build utility performs the following operations:

1. Verify Docker availability.
2. Verify Linux container mode.
3. Read locked Playwright package versions.
4. Validate package version consistency.
5. Select the corresponding official image.
6. Install locked application dependencies.
7. Copy required framework source files.
8. Prepare writable runtime directories.
9. Assign the local framework image tag.

### Actual Build Results

| Metric | Result |
|---|---|
| Initial Build Duration | 205.6 seconds |
| Cached Build Duration | 3.2 seconds |
| Initial Build Context | 262.92 kB |
| Cached Build Context Transfer | 2.49 kB |
| Build Stages | 16/16 |
| Dependency Installation | Passed |
| Package Version Validation | Passed |
| Image Build | Passed |

The cached build reused unchanged Docker layers.

## 12. Container Regression Command

```bash
npm run docker:test
```

The regression command rebuilds the image using
the current source and dependency lockfile.

The utility creates a uniquely named container
for each execution.

The container execution output is displayed
in the host terminal.

## 13. Execution Pipeline

| Stage | Actual Status |
|---|---|
| Docker image build | Passed |
| Container creation | Passed |
| Runtime verification | Passed |
| TypeScript validation | Passed |
| Test discovery | Passed |
| Cross-browser regression | Passed |
| CI quality gate | Passed |
| Private Allure generation | Passed |
| Sanitized public report generation | Passed |
| Artifact export | Passed |
| Container cleanup | Passed |

Private report generation is attempted when
Allure result files exist.

Public report generation requires successful
preceding execution stages.

Container execution does not deploy reports
to GitHub Pages.

## 14. Functional Coverage

| Module | Unique Scenarios |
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

Execution calculation:

```text
45 business scenarios x 3 browser engines = 135
Authentication setup execution = 1
Total configured executions = 136
```

No functional scenario was removed or replaced
during Docker integration.

## 15. Actual Regression Results

| Metric | Expected | Actual |
|---|---:|---:|
| Unique Business Scenarios | 45 | 45 |
| Browser Engines | 3 | 3 |
| Configured Executions | 136 | 136 |
| Total Execution Attempts | 136 | 136 |
| Normal Passes Including Setup | 130 | 130 |
| Expected Defect Failures | 6 | 6 |
| Unexpected Outcomes | 0 | 0 |
| Retried Tests | 0 | 0 |
| Flaky Tests | 0 | 0 |
| Allure Raw Result Files | 136 | 136 |
| Unique Allure Identities | 136 | 136 |
| Complete Reporting Metadata | 136 | 136 |

Additional execution information:

| Metric | Actual Result |
|---|---|
| Test Discovery | 136 tests in 9 files |
| Regression Duration | 5.2 minutes |
| Execution Workers | 1 |
| Global Playwright Errors | 0 |
| CI Quality Gate | Passed |
| Container Exit Code | 0 |

The Playwright terminal reported:

```text
136 passed (5.2m)
```

This includes six correctly classified expected
defect failures.

The actual application outcome distribution is:

- 130 normal passes, including authentication setup.
- 6 expected defect failures.
- 0 unexpected outcomes.

All configured executions satisfied their expected
outcome.

The normal pass proportion is approximately 95.59%.

Expected defect failures must not be presented as
normal application passes.

## 16. Known Defect Verification

| Bug ID | Scenario | Chromium | Firefox | WebKit |
|---|---|---|---|---|
| BUG-001 | DEF-001 | Detected | Detected | Detected |
| BUG-002 | DEF-002 | Detected | Detected | Detected |

### BUG-001

Incorrect inventory product images for the
problem user.

### BUG-002

Bolt T-Shirt add-to-cart failure for the
problem user.

The existing conditional expected-failure strategy
remains unchanged.

Both known application defects were reproduced
across all three browser engines.

## 17. CI Quality Gate Verification

The existing verification script is executed
inside the container:

```bash
npm run ci:verify
```

All acceptance checks passed:

- 45 unique business scenarios.
- 136 unique configured executions.
- 130 normal passes including setup.
- 6 expected defect failures.
- Zero unexpected outcomes.
- Zero flaky tests.
- All 136 execution identities represented in Allure.
- Complete metadata on every Allure result.
- Correct known-defect labels.
- No execution or metadata inconsistencies.
- No global Playwright errors.

Final quality gate status:

```text
CI Quality Gate: PASSED
```

## 18. Private Reporting

The private report is generated using:

```bash
npm run allure:generate
```

Private evidence includes:

- Playwright HTML reports.
- Playwright JSON execution summaries.
- Raw Allure results.
- Private Allure reports.
- Execution history.
- Failure screenshots, traces and videos when captured.
- Generated test data attachments when configured.

Private reports may contain debugging information
that must not be published without sanitization.

## 19. Public Reporting

The sanitized public report is generated using:

```bash
npm run report:public
```

Actual preparation results:

| Metric | Result |
|---|---:|
| Public Result Files | 136 |
| Normal Passes | 130 |
| Expected Defect Failures | 6 |
| Unexpected Outcomes | 0 |
| Raw Attachments Copied | 0 |
| Raw Credentials Copied | 0 |
| Public History Entries | 1 |
| Public Pages Files | 2 |

The public report builder reported that no raw
attachments or credentials were copied.

These counters describe the builder's operation
and are not an exhaustive security scan.

The Docker-generated public report remains local.

GitHub Pages deployment continues to be managed
by the existing GitHub Actions workflow.

## 20. Artifact Management

Host output directory:

```text
test-results/docker-evidence/
```

Verified execution identifier:

```text
2026-12-03T23-45-25-982Z-6392
```

The identifier uses UTC.

The corresponding Bangladesh execution start time
was December 4, 2026, approximately 05:45 AM.

Successful execution structure:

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

Artifacts are copied using docker cp after the
container finishes execution.

Authentication storage state is not included
in the configured export list.

The existing test-results Git exclusion also
excludes the Docker evidence directory.

## 21. Actual Artifact Export Results

| Exported Artifact | Reported Size |
|---|---:|
| playwright-report | 7.07 MB |
| allure-results | 7.89 MB |
| allure-report | 16.9 MB |
| allure-history.jsonl | 217 kB |
| test-results | 15.1 MB |

Artifact export status:

```text
Artifact export: PASSED
```

These are the sizes reported by the Docker
copy operation.

The execution utility also writes container.log
and execution-summary.json.

The Docker execution log confirms successful
artifact export and container removal.

Host-side visual report verification was
subsequently confirmed by the project developer.

## 22. Artifact Inspection Commands

Select the latest evidence directory in PowerShell:

```powershell
$latest = Get-ChildItem test-results/docker-evidence -Directory | Sort-Object LastWriteTime -Descending | Select-Object -First 1
```

Inspect exported files:

```powershell
Get-ChildItem $latest.FullName
```

Inspect execution summary:

```powershell
Get-Content (Join-Path $latest.FullName "execution-summary.json")
```

Open the Playwright HTML report:

```powershell
Start-Process (Join-Path $latest.FullName "playwright-report/index.html")
```

Open the sanitized public report:

```powershell
Start-Process (Join-Path $latest.FullName "test-results/pages-site/index.html")
```

Verify container cleanup:

```powershell
docker ps -a --filter "name=saucedemo-e2e-"
```

## 23. Failure Handling

The execution utility propagates nonzero
container execution outcomes.

Unexpected failures are not suppressed.

Available artifacts are exported after the
container exits.

Missing or failed artifact exports produce a
failed host execution outcome.

Containers are retained when artifact export
fails, allowing further investigation.

Containers are removed after successful
artifact export.

The execution summary records the container
exit code and artifact export status.

## 24. Container Lifecycle

```mermaid
flowchart TD
    A[Build Image] --> B[Create Container]
    B --> C[Start Container]
    C --> D[Execute Regression]
    D --> E[Container Exits]
    E --> F[Export Artifacts]
    F --> G{Export Successful?}
    G -->|Yes| H[Remove Container]
    G -->|No| I[Retain Container]
    H --> J[Evaluate Final Exit Status]
    I --> J
```

The verified regression container was successfully
removed after artifact export.

Final terminal output:

```text
=== Final Docker Verification ===
Container exit code: 0
Artifact export: PASSED
Docker regression: PASSED
```

## 25. History Management

Docker-generated execution history is independent
of GitHub Actions execution history.

Each new container starts with a clean reporting
environment.

Container history is exported for local inspection.

History is not automatically restored between
independent Docker executions.

The existing GitHub Actions history restoration
mechanism remains unchanged.

## 26. Technical Incident Record

### TECH-DOCKER-001: Docker Engine Connection Failure

Observed error:

```text
failed to connect to the docker API at
npipe:////./pipe/dockerDesktopLinuxEngine
```

### Observed Conditions

- Docker CLI was installed.
- Docker CLI version was available.
- Docker Linux Engine was initially inaccessible.

### Resolution

Docker Desktop was started.

Linux Engine connectivity was verified using:

```bash
docker info --format '{{.OSType}}'
```

Actual output:

```text
linux
```

Subsequent image build and container execution
completed successfully.

The precise underlying startup condition was
not independently diagnosed.

No framework source changes were required.

### Status

Resolved.

## 27. Architecture Decisions

| Alternative | Decision |
|---|---|
| Generic Linux base image | Not selected |
| Official Playwright image | Selected |
| Unversioned latest image | Rejected |
| Lockfile-based image selection | Selected |
| Repeated browser installation | Rejected |
| Copy host node_modules | Rejected |
| Unrestricted repository copy | Rejected |
| Allowlisted build context | Selected |
| Privileged execution | Rejected |
| Non-root runtime user | Selected |
| Host source bind mount | Not selected |
| Artifact export using docker cp | Selected |
| Automatic removal before export | Rejected |
| Existing CI workflow replacement | Deferred |

## 28. GitHub Actions Integration

Docker integration adds a separate local execution
environment.

The existing GitHub Actions workflow remains
architecturally unchanged.

It continues to manage:

- Automated cross-browser regression.
- CI quality gate verification.
- Private execution artifacts.
- Persistent Allure history.
- Sanitized public report preparation.
- GitHub Pages deployment.

The primary GitHub Actions pipeline has not
been migrated to Docker.

Post-commit CI verification is required before
the Phase 12 version release.

## 29. Docker Command Reference

| Command | Purpose |
|---|---|
| docker --version | Verify Docker CLI |
| docker info | Inspect Docker environment |
| docker run --rm hello-world | Verify basic container execution |
| npm run docker:build | Build the framework image |
| npm run docker:test | Execute complete container regression |
| docker image ls | List local images |
| docker ps -a | List containers |

## 30. Verification Checklist

- [x] Docker Desktop operational.
- [x] Linux container mode verified.
- [x] Docker image built successfully.
- [x] Playwright package versions matched.
- [x] TypeScript validation passed.
- [x] Test discovery identified 136 executions.
- [x] Cross-browser regression passed.
- [x] CI quality gate passed.
- [x] Zero unexpected outcomes.
- [x] Zero retried tests.
- [x] Zero flaky tests.
- [x] Both known defects reproduced.
- [x] Private Allure report generated.
- [x] Sanitized public report generated.
- [x] Artifacts exported successfully.
- [x] Container exit code was zero.
- [x] Completed container removed.
- [x] Host report inspection confirmed.
- [ ] Final documentation committed.
- [ ] Remote CI verified after Docker integration.
- [ ] Version v1.5.0 released.

## 31. Troubleshooting

| Issue | Investigation |
|---|---|
| Docker command unavailable | Verify Docker Desktop installation |
| Docker daemon unavailable | Start Docker Desktop |
| Incorrect container mode | Switch to Linux containers |
| Image tag unavailable | Verify locked Playwright release |
| Package version mismatch | Inspect package-lock.json |
| Dependency installation failure | Inspect build logs |
| Browser launch failure | Inspect container logs |
| Regression failure | Inspect exported Playwright report |
| Quality gate failure | Inspect JSON execution summary |
| Artifact export failure | Inspect retained container |
| Missing public report | Inspect preceding execution stages |

## 32. Limitations

- Docker requires compatible host hardware and OS.
- Initial image downloads require internet access.
- SauceDemo remains an external application dependency.
- Container performance depends on host resources.
- Image versions are pinned by tag, not by digest.
- Container Node.js differs from the existing CI runtime.
- Container execution currently uses one worker.
- Independent Docker runs do not automatically share history.
- Artifact exports may contain private debugging evidence.
- Exported evidence under test-results may be deleted
  by subsequent host Playwright executions.
- Important Docker evidence should be archived separately.
- The existing GitHub Actions pipeline does not run
  inside the newly created Docker image.
- This implementation does not deploy SauceDemo itself.
- Successful trusted-site execution does not establish
  complete container security.

## 33. Official References

- https://playwright.dev/docs/docker
- https://docs.docker.com/desktop/setup/install/windows-install/
- https://docs.docker.com/reference/dockerfile/
- https://docs.docker.com/reference/cli/docker/container/cp/

## 34. Final Implementation Summary

Docker integration successfully reproduced the
existing automation acceptance baseline in a
Linux container.

All 136 configured executions satisfied their
expected outcomes.

Both known application defects remained detectable
across Chromium, Firefox and WebKit.

The CI quality gate, private report generation,
sanitized public report generation, artifact
export and container cleanup completed successfully.

---

**Milestone:** Phase 12

**Implementation Verification:** PASSED

**Documentation and Release:** Pending finalization

**Target Version:** v1.5.0

**Next Milestone:** Final Regression and Professional Documentation
