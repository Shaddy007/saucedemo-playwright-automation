# Defect Summary

Run start (UTC): 2026-12-04T01:26:25.744Z

| Bug | Scenario | Requirement | Severity | Priority | Status |
|---|---|---|---|---|---|
| [BUG-001](bug-reports/BUG-001.md) | DEF-001 | REQ-INV-003 | Medium (S3) | High (P2) | Open; reproduced on all three browsers |
| [BUG-002](bug-reports/BUG-002.md) | DEF-002 | REQ-CART-001 | High (S2) | High (P2) | Open; reproduced on all three browsers |

BUG-001: problem_user sees the same incorrect product image for all six inventory products. BUG-002: problem_user cannot add the Bolt T-Shirt to cart. Both are dedicated expected-failure tests, not skipped tests. Six expected failures represent two unique defects, not six distinct defects. No unexpected outcomes were observed in the validated run. This does not rule out other application defects.
