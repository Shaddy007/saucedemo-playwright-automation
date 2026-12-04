# TECH-PERF-002 — CART-006 Parallel Execution Stability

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
