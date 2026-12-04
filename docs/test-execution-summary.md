# Final Native Test Execution Summary

Run start (UTC): 2026-12-04T02:24:32.929Z

This record is generated from the final Playwright JSON report after validating the full execution baseline. The CI and Allure verifiers must also be run separately.

| Metric | Observed result |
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
| Duration (seconds) | 197.2 |

Normal pass proportion including setup: 130/136 = 95.59%. Business executions alone: 129/135 normal passes (95.56%). All expected outcomes were satisfied; six application executions still failed as expected. This is not a defect-free release or a production readiness certificate.

## Technical incident resolution
CART-006 WebKit parallel stability improved from 4/10 to 8/10 to 10/10 expected scenario outcomes after targeted timeout and bidirectional UI readiness checks. The full native regression and both reporting verifiers passed. See [TECH-PERF-002](TECH-PERF-002.md) for investigation, observed results and limitations.

## Previously verified Docker and remote CI evidence
December 4, 2026: Docker regression 5.2 minutes, 136 executions, 130 normal passes, six expected defects, no retries/flaky/unexpected outcomes, exit code 0, successful artifact export. GitHub Actions run #12 at commit 4b2dbe7 succeeded in 8m 20s, with eight artifacts and successful Pages deployment. These are Phase 12 historical results, not final public workflow results.

## Conclusion
Native execution baseline verified. Final security audit, public-safe workflow and release verification are separate gates. See [Publication Controls](portfolio-publication.md).
