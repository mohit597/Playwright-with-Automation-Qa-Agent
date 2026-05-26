# Scenario Generator - Requirements to Test Scenarios Conversion

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 3)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how to convert raw requirements (from JIRA, user stories, specifications) into well-structured, testable scenarios that can be executed as automated tests.

---

## 📋 Scenario Definition

### What is a Test Scenario?

A test scenario is a structured description of:
- **What** to test (feature/requirement)
- **How** to test it (preconditions, steps, actions)
- **When** to test it (triggers, conditions)
- **Why** to test it (acceptance criteria, business value)
- **Expected** outcome (success criteria)

### Anatomy of a Scenario

```
Scenario: [Specific test case name]
├─ Preconditions
│  └─ What must be true before test starts
├─ Actions
│  ├─ Step 1: User action
│  ├─ Step 2: System response
│  └─ Step N: Final action
├─ Expected Results
│  ├─ Result 1: Expected outcome
│  └─ Result N: Final verification
├─ Test Data Required
│  └─ What data is needed
├─ Priority
│  └─ Critical / High / Medium / Low
└─ Tags
   └─ @smoke, @regression, @api
```

---

## 🔄 Requirement to Scenario Conversion

### Input: Raw Requirement

```
JIRA Ticket: PROJ-1234
Title: "Implement User Login"
Description: "Users should be able to log into the system using email and password"

Acceptance Criteria:
  1. User can enter email address
  2. User can enter password
  3. Valid credentials grant access to dashboard
  4. Invalid credentials show error message
  5. Account locked after 5 failed attempts
  6. Password reset option available
```

### Output: Structured Scenarios

```
Scenario 1: User logs in with valid email and password
Preconditions:
  - User not currently logged in
  - Valid user account exists
  - User at login page

Actions:
  1. Enter valid email (user@example.com)
  2. Enter valid password (SecurePass123!)
  3. Click login button
  4. Wait for page load

Expected Results:
  - User redirected to dashboard
  - Welcome message displayed
  - User session created

Test Data:
  - Email: user@example.com
  - Password: SecurePass123!

Priority: CRITICAL
Tags: @smoke, @critical, @regression

---

Scenario 2: System rejects login with invalid password
Preconditions:
  - User not currently logged in
  - Valid user account exists
  - User at login page

Actions:
  1. Enter valid email (user@example.com)
  2. Enter invalid password (WrongPass123!)
  3. Click login button

Expected Results:
  - Error message displayed: "Invalid credentials"
  - User remains on login page
  - No session created

Test Data:
  - Email: user@example.com
  - Password: WrongPass123!

Priority: CRITICAL
Tags: @smoke, @critical, @regression

---

Scenario 3: Account locks after 5 failed login attempts
Preconditions:
  - User account exists
  - User has just failed 4 login attempts
  - User at login page

Actions:
  1. Enter email for locked account
  2. Enter a wrong password
  3. Click login button

Expected Results:
  - Error message: "Account temporarily locked"
  - User cannot attempt more logins
  - Account remains locked for 30 minutes

Test Data:
  - Email: locked@example.com
  - Failed previous attempts: 4

Priority: HIGH
Tags: @security, @regression
```

---

## 🎯 Scenario Extraction Algorithm

### 7-Step Process

```
STEP 1: Analyze Requirement
├─ Identify feature/functionality
├─ Extract acceptance criteria
└─ Note business rules

STEP 2: Identify Main Flows
├─ Happy path (success scenario)
├─ Sad paths (error scenarios)
└─ Edge cases (boundary conditions)

STEP 3: Extract Test Actions
├─ User actions (login, click, enter)
├─ System responses (redirect, show message)
└─ Data interactions (create, update, delete)

STEP 4: Identify Test Data
├─ Valid data sets
├─ Invalid data sets
└─ Boundary data

STEP 5: Define Preconditions
├─ System state required
├─ User state required
└─ Data prerequisites

STEP 6: Define Expected Results
├─ Primary outcome
├─ Secondary verifications
└─ Error messages

STEP 7: Categorize & Tag
├─ Assign priority
├─ Apply tags
└─ Group related scenarios
```

---

## 📝 Scenario Types

### Happy Path Scenarios

```
✅ HAPPY PATH: Main success flow

Scenario: User successfully logs in
Preconditions:
  - Valid user exists
  - Correct credentials known
  - User on login page

Actions:
  1. Fill valid email
  2. Fill valid password
  3. Click login

Expected Results:
  - Dashboard page displayed
  - Welcome message shown
  - User menu shows logged-in user

Priority: CRITICAL
Tags: @smoke, @critical
```

### Error Path Scenarios

```
⚠️ ERROR PATH: Error conditions and recovery

Scenario: Invalid credential error handling
Preconditions:
  - User on login page
  - Account exists but wrong password

Actions:
  1. Fill correct email
  2. Fill incorrect password
  3. Click login

Expected Results:
  - Error message displayed
  - User remains on login page
  - Error message is specific

Priority: HIGH
Tags: @error-handling, @regression

---

Scenario: Network timeout recovery
Preconditions:
  - Network latency expected
  - User on checkout page
  - Submit payment action triggered

Actions:
  1. Click submit payment
  2. Network timeout occurs
  3. Retry request automatically

Expected Results:
  - Timeout error message shown
  - Retry automatically attempted
  - Transaction completes after retry

Priority: HIGH
Tags: @network, @resilience
```

### Edge Case Scenarios

```
🔍 EDGE CASE: Boundary conditions and special cases

Scenario: Login with special characters in password
Preconditions:
  - User with special character password exists
  - User on login page

Actions:
  1. Fill email
  2. Fill password with special chars: P@$$w0rd!#%
  3. Click login

Expected Results:
  - Login succeeds
  - Dashboard displays
  - No encoding errors

Priority: MEDIUM
Tags: @edge-case, @data-validation

---

Scenario: Login with expired session
Preconditions:
  - User previously logged in
  - Session token expired
  - User has stored credentials in browser

Actions:
  1. User attempts to access protected page
  2. System detects expired session
  3. User redirected to login

Expected Results:
  - Login page displayed
  - Previous session cleared
  - Session warning shown

Priority: MEDIUM
Tags: @session-management
```

---

## 📊 Scenario Template

### Complete Structured Format

```
---
id: LOGIN_001
title: User logs in with valid credentials
feature: Authentication
description: Verify user can successfully log in with email and password
priority: CRITICAL
status: Active
tags:
  - @smoke
  - @critical
  - @authentication
  - @ui
testType: UI
browser: [chromium, firefox]
automationLevel: Automated
estimatedTime: 2 minutes
lastReviewDate: 2026-04-14
---

## Preconditions

- [ ] User is not currently logged in
- [ ] Valid user account exists in system
- [ ] User navigates to login page (/login)
- [ ] Browser is at supported resolution (1024x768 minimum)
- [ ] Network connection is stable

## Test Actions

| # | Action | Expected State |
|---|--------|-----------------|
| 1 | Navigate to login page | Login form visible |
| 2 | Enter email: user@example.com | Email field populated |
| 3 | Enter password: SecurePass123! | Password field populated |
| 4 | Click login button | Loading indicator appears |
| 5 | Wait for redirection | Dashboard page URL shows |

## Expected Results

### Primary Outcome
- [ ] User redirected to dashboard page (/dashboard)
- [ ] Welcome message displays: "Welcome, [User Name]"
- [ ] User profile menu shows logged-in username

### Secondary Verifications
- [ ] User session token created
- [ ] User preferences loaded
- [ ] Recent activity displays correctly

### System State
- [ ] Active session exists
- [ ] Session timeout set to 30 minutes
- [ ] User audit log updated

## Test Data

| Field | Value | Notes |
|-------|-------|-------|
| Email | user@example.com | Valid account |
| Password | SecurePass123! | Correct password |
| Username | John Doe | Expected display name |

## Error Handling

| Scenario | Handler | Recovery |
|----------|---------|----------|
| Network timeout | Show retry button | Auto-retry after 3s |
| Invalid session | Clear cache | Redirect to login |
| Page load error | Show error message | Manual retry option |

## Acceptance Criteria

- ✓ User successfully authenticated
- ✓ Session established and maintained
- ✓ Dashboard fully loads without errors
- ✓ No security warnings or errors
- ✓ Performance: < 3 seconds to dashboard

## Related Scenarios

- LOGIN_002: Login with invalid password
- LOGIN_003: Account lockout after failed attempts
- LOGIN_004: Session timeout and re-login

## Implementation Notes

- Uses Page Object: LoginPage.js
- Depends on: LoginPage, DashboardPage
- No external API calls required
- Database access: User authentication table only

---
```

---

## 🔍 Scenario Validation Checklist

Before generating tests from scenarios:

```
✓ Each scenario tests ONE feature/behavior
✓ Preconditions are clear and verifiable
✓ Actions are atomic and in logical order
✓ Expected results are specific and measurable
✓ Test data is complete and realistic
✓ Priority assigned appropriately
✓ Tags are relevant and consistent
✓ No interdependencies between scenarios
✓ Scenario can run in isolation
✓ Clear success and failure criteria
✓ Acceptable performance expectations
✓ Error handling defined
✓ Acceptable accessibility requirements
✓ Browser/device compatibility noted
```

---

## 📈 Scenario Categorization

### By Priority

```
CRITICAL (P0)
└─ Core functionality that breaks the app if it fails
   Examples: Login, Logout, Payment Processing, Data Save

HIGH (P1)
└─ Important features but workarounds exist
   Examples: Password Reset, Error Messages, User Preferences

MEDIUM (P2)
└─ Nice to have features, doesn't block main workflow
   Examples: UI Animations, Search Filters, Advanced Options

LOW (P3)
└─ Nice to have features, rarely tested
   Examples: Accessibility features, Performance optimization
```

### By Type

```
@smoke          - Quick health check tests
@regression     - Prevent regressions
@api            - API functionality
@ui             - User interface
@security       - Security testing
@performance    - Performance testing
@e2e            - End-to-end flows
@edge-case      - Boundary conditions
@error-handling - Error scenarios
@data-driven    - Multiple data sets
```

---

## 🔗 Scenario Dependencies

### Dependency Graph

```
Scenario: User buys product
├─ Depends on: User logs in (need logged-in state)
├─ Depends on: Product exists (need valid product ID)
├─ Depends on: Cart functionality (need add to cart)
└─ Depends on: Payment method exists (need payment method)

Represented as:
```yaml
scenario: CheckoutFlow
dependencies:
  - LoginFlow (must run first)
  - ProductCatalog (product must exist)
  - CartFeature (add to cart must work)
  - PaymentMethods (payment option must exist)
prerequisite_scenarios:
  - LOGIN_001
  - PRODUCT_CREATION_001
  - CART_ADD_001
```

### Independent vs Dependent

```
✅ INDEPENDENT (Good):
- Login with valid credentials
- Login with invalid password
- Password reset flow
└─ Can run in any order, multiple browsers

❌ DEPENDENT (Problematic):
- Scenario B assumes Scenario A ran first
- Scenario C relies on data created by Scenario B
- Tests pass when run together, fail standalone
└─ Makes tests fragile and hard to maintain
```

---

## 🎯 Scenario Organization

### Directory Structure

```
testcases/
├── ui/
│   ├── authentication/
│   │   ├── login.scenarios.md
│   │   ├── logout.scenarios.md
│   │   └── passwordReset.scenarios.md
│   ├── userManagement/
│   │   ├── createUser.scenarios.md
│   │   └── editProfile.scenarios.md
│   └── checkout/
│       ├── addToCart.scenarios.md
│       └── payment.scenarios.md
├── api/
│   ├── users/
│   │   ├── getUser.scenarios.md
│   │   └── createUser.scenarios.md
│   └── products/
│       ├── searchProducts.scenarios.md
│       └── getProduct.scenarios.md
└── e2e/
    ├── userRegistration.scenarios.md
    └── purchaseFlow.scenarios.md
```

---

## 🚫 Anti-Patterns to Avoid

```
❌ Scenario: "User clicks everything in the app"
✅ CORRECT:
   Scenario: "User navigates to dashboard"
   (focused, specific)

---

❌ Scenario: "Super long scenario with 20 steps"
✅ CORRECT:
   Scenario: "User logs in"
   (atomic, one main action)

---

❌ Scenario: "If this happens, then that, unless XYZ"
✅ CORRECT:
   Scenario: "User logs in successfully"
   Scenario: "System rejects invalid password"
   (separate scenarios for different paths)

---

❌ Precondition: "Database is in some state"
✅ CORRECT:
   Precondition: "Valid user account exists in system"
   (specific and verifiable)

---

❌ Expected Result: "It should work"
✅ CORRECT:
   Expected Result: "User redirected to dashboard, welcome message displays"
   (specific and measurable)
```

---

## 📝 Scenario Generation from Requirements

### JIRA → Scenarios Mapping

```javascript
// Input: JIRA requirement
{
  title: "User can search products",
  acceptanceCriteria: [
    "Search by product name returns matching products",
    "Search by category filters correctly",
    "Empty search shows all products",
    "Special characters are handled properly"
  ]
}

// Generated Scenarios:
1. Search by product name (Happy path)
2. Search with special characters (Edge case)
3. Search with empty results (Error path)
4. Search by category filter (Variation)
5. Empty search returns all products (Variation)
```

### BDD/Gherkin Format → Scenarios

```gherkin
Feature: User Login
  Scenario: Valid login credentials grant access
    Given user is on login page
    When user enters valid email
    And user enters valid password
    And user clicks login
    Then user is redirected to dashboard
    And welcome message is displayed

  Scenario: Invalid password shows error
    Given user is on login page
    When user enters valid email
    And user enters invalid password
    And user clicks login
    Then error message "Invalid credentials" is shown
    And user remains on login page

// Converts to:
Scenario 1: Valid login credentials grant access
Scenario 2: Invalid password shows error
```

---

## ✅ Scenario Generation Workflow

1. **Extract Requirements**
   - Parse JIRA/QTest/User Stories
   - Identify acceptance criteria

2. **Identify Test Flows**
   - Happy path
   - Error paths
   - Edge cases

3. **Create Scenarios**
   - Generate structured scenarios
   - Add preconditions
   - Define actions
   - Specify expected results

4. **Extract Test Data**
   - Valid data sets
   - Invalid data sets
   - Boundary values

5. **Assign Metadata**
   - Priority
   - Tags
   - Effort estimate

6. **Validate Scenarios**
   - Check completeness
   - Verify independence
   - Confirm clarity

7. **Generate Report**
   - Scenario inventory
   - Coverage analysis
   - Estimated effort

---

## 🚫 Halt Conditions

Halt scenario generation if:

1. ❌ Requirements are ambiguous or incomplete
2. ❌ Acceptance criteria not provided or unclear
3. ❌ Test data not available or not defined
4. ❌ Feature implementation status unknown
5. ❌ Performance requirements conflict with test approach

**On Halt**: Request clarification, additional specifications, or data before proceeding.

---

## ✅ Success Criteria

Scenarios are successfully generated when:

✅ Clear preconditions for each scenario  
✅ Actions are atomic and sequential  
✅ Expected results are specific and measurable  
✅ All acceptance criteria covered  
✅ Happy path scenarios created  
✅ Error path scenarios created  
✅ Edge cases identified and covered  
✅ Scenarios are independent  
✅ Priorities assigned appropriately  
✅ Tags consistently applied  
✅ Test data complete and realistic  
✅ Scenarios ready for test step creation  

