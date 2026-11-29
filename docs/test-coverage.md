
# Test Coverage

## 1. Project Overview

| Item | Details |
|---|---|
| Project | SauceDemo E-commerce Automation Framework |
| Application | https://www.saucedemo.com |
| Automation Tool | Playwright |
| Programming Language | TypeScript |
| Design Pattern | Page Object Model |
| Test Approach | Functional, UI, Smoke, Regression, Negative, E2E |
| Browsers | Chromium, Firefox, WebKit |

## 2. Module Coverage Summary

| Module | Planned | Automated | Remaining | Status |
|---|---:|---:|---:|---|
| Authentication | 8 | 8 | 0 | Completed |
| Inventory & Sorting | 7 | 0 | 7 | Pending |
| Product Details | 5 | 0 | 5 | Pending |
| Shopping Cart | 6 | 0 | 6 | Pending |
| Checkout Information | 6 | 0 | 6 | Pending |
| Checkout Overview & Completion | 6 | 0 | 6 | Pending |
| Menu, Navigation & Defect Detection | 7 | 0 | 7 | Pending |
| **Total** | **45** | **8** | **37** | **In Progress** |

## 3. Module 1: Authentication

### 3.1 Objective

Validate authentication functionality, credential validation, mandatory
field validation, logout, unauthorized page access, and error message
dismissal across supported browser projects.

### 3.2 Test Scenarios

| Test ID | Test Scenario | Expected Result | Priority | Test Type | Tags |
|---|---|---|---|---|---|
| AUTH-001 | Login with valid credentials | User navigates to the inventory page | High | Positive | @smoke, @regression |
| AUTH-002 | Login with a locked-out user | Login is rejected with a locked-out user error | High | Negative | @negative, @regression |
| AUTH-003 | Login with incorrect password | Login is rejected with an invalid credentials error | High | Negative | @negative, @regression |
| AUTH-004 | Login with empty username | Username required error is displayed | High | Negative, Field Validation | @negative, @regression |
| AUTH-005 | Login with empty password | Password required error is displayed | High | Negative, Field Validation | @negative, @regression |
| AUTH-006 | Verify successful logout | User returns to the login page and the login form is visible | High | Positive | @smoke, @regression |
| AUTH-007 | Verify protected page access without login | Unauthorized user is redirected to the login page with an error message | High | Negative, Access Control | @negative, @regression |
| AUTH-008 | Verify login error message dismissal | Error disappears and the login form remains usable | Medium | Functional, UI | @regression |

### 3.3 Cross-Browser Execution Results

| Test ID | Chromium | Firefox | WebKit |
|---|---|---|---|
| AUTH-001 | Passed | Passed | Passed |
| AUTH-002 | Passed | Passed | Passed |
| AUTH-003 | Passed | Passed | Passed |
| AUTH-004 | Passed | Passed | Passed |
| AUTH-005 | Passed | Passed | Passed |
| AUTH-006 | Passed | Passed | Passed |
| AUTH-007 | Passed | Passed | Passed |
| AUTH-008 | Passed | Passed | Passed |

### 3.4 Test Execution Summary

| Metric | Result |
|---|---:|
| Unique Test Scenarios | 8 |
| Browsers Tested | 3 |
| Total Test Executions | 24 |
| Passed | 24 |
| Failed | 0 |
| Skipped | 0 |
| Pass Rate | 100% |
| Planned Authentication Coverage | 100% |
| Overall Planned Scenario Coverage | 17.78% |

### 3.5 Framework Implementation

- Page Object Model
- Reusable Menu component
- Centralized JSON test data
- Data-driven testing
- Custom Playwright fixtures
- Independent browser contexts
- Authentication state management using storageState
- Cross-browser execution
- Parallel test execution support
- Smoke and regression tagging
- HTML test reporting
- Failure screenshots, videos, and traces
- TypeScript static type checking

### 3.6 Requirement Traceability

| Requirement ID | Requirement | Test Coverage |
|---|---|---|
| REQ-AUTH-001 | Valid users can authenticate successfully | AUTH-001 |
| REQ-AUTH-002 | Locked-out users cannot authenticate | AUTH-002 |
| REQ-AUTH-003 | Invalid credentials must be rejected | AUTH-003 |
| REQ-AUTH-004 | Username must be mandatory | AUTH-004 |
| REQ-AUTH-005 | Password must be mandatory | AUTH-005 |
| REQ-AUTH-006 | Authenticated users can log out | AUTH-006 |
| REQ-AUTH-007 | Protected pages require authentication | AUTH-007 |
| REQ-AUTH-008 | Login error messages can be dismissed | AUTH-008 |

### 3.7 Defect Status

No unexpected defects were observed during the reported execution
of the eight authentication scenarios.

The locked-out user rejection is expected application behavior
and is not considered a defect.

### 3.8 Scope and Limitations

The authentication module covers the eight planned UI-level scenarios.

The following areas are outside the current authentication test scope:

- User registration
- Password reset
- Multi-factor authentication
- Account recovery
- API-level authentication
- Session expiration
- Security penetration testing
- Protected page access after logout
- Concurrent login session management

The reported 100% coverage represents completion of the planned
authentication scenarios, not exhaustive application coverage.

### 3.9 Execution Commands

Run authentication tests on Chromium:

```bash
npx playwright test tests/auth/login.spec.ts --project=chromium
```

Run authentication tests across all three browsers:

```bash
npx playwright test tests/auth/login.spec.ts --project=chromium --project=firefox --project=webkit
```

Run authentication smoke tests:

```bash
npx playwright test tests/auth/login.spec.ts --grep @smoke
```

Run authentication negative tests:

```bash
npx playwright test tests/auth/login.spec.ts --grep @negative
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

View HTML report:

```bash
npx playwright show-report
```
