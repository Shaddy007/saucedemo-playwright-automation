# Requirements Traceability Matrix

Evidence start: 2026-12-04T02:24:32.929Z (UTC).

43 unique requirement identifiers map to 45 business scenarios; two dedicated defect scenarios share existing requirement IDs. Each scenario is executed across three browser engines. Setup is not a business requirement. Coverage is 45/45 planned scenarios, not an assertion that all requirements are satisfied.

| Requirement | Description | Scenario | Chromium | Firefox | WebKit |
|---|---|---|---|---|---|
| REQ-AUTH-001 | Authenticate valid users | AUTH-001 | Pass | Pass | Pass |
| REQ-AUTH-002 | Prevent locked-out users from logging in | AUTH-002 | Pass | Pass | Pass |
| REQ-AUTH-003 | Reject invalid credentials | AUTH-003 | Pass | Pass | Pass |
| REQ-AUTH-004 | Validate mandatory username | AUTH-004 | Pass | Pass | Pass |
| REQ-AUTH-005 | Validate mandatory password | AUTH-005 | Pass | Pass | Pass |
| REQ-AUTH-006 | Allow authenticated users to log out | AUTH-006 | Pass | Pass | Pass |
| REQ-AUTH-007 | Prevent unauthorized inventory access | AUTH-007 | Pass | Pass | Pass |
| REQ-AUTH-008 | Allow authentication error dismissal | AUTH-008 | Pass | Pass | Pass |
| REQ-INV-001 | Display the complete product catalog | INV-001 | Pass | Pass | Pass |
| REQ-INV-002 | Display accurate product names and prices | INV-002 | Pass | Pass | Pass |
| REQ-INV-003 | Display correct and successfully loaded product images | INV-003 | Pass | Pass | Pass |
| REQ-INV-004 | Support ascending alphabetical sorting | INV-004 | Pass | Pass | Pass |
| REQ-INV-005 | Support descending alphabetical sorting | INV-005 | Pass | Pass | Pass |
| REQ-INV-006 | Support ascending numerical price sorting | INV-006 | Pass | Pass | Pass |
| REQ-INV-007 | Support descending numerical price sorting | INV-007 | Pass | Pass | Pass |
| REQ-PD-001 | Open details through product name | PD-001 | Pass | Pass | Pass |
| REQ-PD-002 | Open details through product image | PD-002 | Pass | Pass | Pass |
| REQ-PD-003 | Display accurate product details and images | PD-003 | Pass | Pass | Pass |
| REQ-PD-004 | Navigate back to complete inventory | PD-004 | Pass | Pass | Pass |
| REQ-PD-005 | Add and remove products directly from details | PD-005 | Pass | Pass | Pass |
| REQ-CART-001 | Add an individual product | CART-001 | Pass | Pass | Pass |
| REQ-CART-002 | Support multiple additions and accurate badge updates | CART-002 | Pass | Pass | Pass |
| REQ-CART-003 | Display accurate product information and quantities | CART-003 | Pass | Pass | Pass |
| REQ-CART-004 | Remove an individual product | CART-004 | Pass | Pass | Pass |
| REQ-CART-005 | Remove all products and restore empty state | CART-005 | Pass | Pass | Pass |
| REQ-CART-006 | Preserve cart contents during navigation and reload | CART-006 | Pass | Pass | Pass |
| REQ-CI-001 | Allow progression with valid customer information | CI-001 | Pass | Pass | Pass |
| REQ-CI-002 | Prevent empty submission and allow error dismissal | CI-002 | Pass | Pass | Pass |
| REQ-CI-003 | Require a first name | CI-003 | Pass | Pass | Pass |
| REQ-CI-004 | Require a last name | CI-004 | Pass | Pass | Pass |
| REQ-CI-005 | Require a postal code | CI-005 | Pass | Pass | Pass |
| REQ-CI-006 | Cancel checkout without losing selected products | CI-006 | Pass | Pass | Pass |
| REQ-CO-001 | Display accurate order products and quantities | CO-001 | Pass | Pass | Pass |
| REQ-CO-002 | Display expected payment and shipping information | CO-002 | Pass | Pass | Pass |
| REQ-CO-003 | Calculate accurate item subtotal | CO-003 | Pass | Pass | Pass |
| REQ-CO-004 | Calculate accurate tax and final total | CO-004 | Pass | Pass | Pass |
| REQ-CO-005 | Cancel overview without losing cart products | CO-005 | Pass | Pass | Pass |
| REQ-CO-006 | Complete purchase, display confirmation, clear cart, and allow home navigation | CO-006 | Pass | Pass | Pass |
| REQ-MENU-001 | Allow the menu to open, display all options, and close | MENU-001 | Pass | Pass | Pass |
| REQ-MENU-002 | Navigate to inventory without losing cart contents | MENU-002 | Pass | Pass | Pass |
| REQ-MENU-003 | Provide the correct About link destination | MENU-003 | Pass | Pass | Pass |
| REQ-MENU-004 | Reset the shopping cart and restore its empty state | MENU-004 | Pass | Pass | Pass |
| REQ-MENU-005 | Prevent protected inventory access after logout | MENU-005 | Pass | Pass | Pass |
| REQ-INV-003 | Display correct product images for the tested user account | DEF-001 | Expected failure (BUG-001) | Expected failure (BUG-001) | Expected failure (BUG-001) |
| REQ-CART-001 | Allow successful addition of an eligible product | DEF-002 | Expected failure (BUG-002) | Expected failure (BUG-002) | Expected failure (BUG-002) |

See [Detailed Coverage](test-coverage.md) for steps and historical results.
