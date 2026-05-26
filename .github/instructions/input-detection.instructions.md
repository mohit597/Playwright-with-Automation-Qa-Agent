# Input Detection - Requirement Source Analysis

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 1, Stage 4)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how the automation agent detects, validates, and analyzes test requirements from various sources (JIRA, QTest, Excel, User Stories, API specs).

---

## 🔍 Input Source Detection

### Supported Input Sources

```
1. JIRA Tickets
   Format: PROJ-1234 or JIRA URL
   Pattern: https://jira.example.com/browse/PROJ-1234
   
2. QTest Cases
   Format: QTest ID or URL
   Pattern: https://qtest.example.com/project/1/test-case/5678
   
3. Excel/CSV Files
   Format: Spreadsheet with test scenarios
   Pattern: testcases.xlsx or scenarios.csv
   
4. API Specification
   Format: OpenAPI/Swagger specs
   Pattern: swagger.json or openapi.yaml
   
5. User Stories
   Format: BDD/Gherkin format
   Pattern: Feature files (.feature) or markdown
   
6. HTML Source
   Format: Raw HTML for UI testing
   Pattern: HTML markup or file reference
   
7. Direct Input
   Format: Pasted requirement text
   Pattern: Structured requirement description
```

---

## 🔎 Input Validation

### Validation Checklist

For each input source:

```
✓ Source is accessible
✓ Source is not empty
✓ Format is recognizable
✓ Content is relevant to testing
✓ Sufficient detail provided
✓ No encoding issues
✓ Proper authentication (if needed)
```

### Error Handling

```javascript
if (!input || input.trim() === '') {
  HALT("Empty input detected. Please provide test requirement.");
}

if (!isValidSource(input)) {
  HALT(`Unrecognized input source. Supported formats: ${SUPPORTED_FORMATS}`);
}

if (!isAccessible(input)) {
  HALT(`Cannot access input source. Check permissions or URL.`);
}
```

---

## 📋 Content Extraction

### From JIRA Tickets

```
Extract these fields:
├── Title/Summary (requirement description)
├── Description (scenario details)
├── Acceptance Criteria (expected results)
├── Story Points (test complexity)
├── Tags/Labels (test categorization)
├── Attachments (test data, screenshots)
└── Comments (clarifications, test edge cases)

Example JIRA Ticket:
Title: "User Login with Valid Credentials"
Description: "As a user, I want to log in with email and password"
Acceptance Criteria:
  ✓ User can enter email
  ✓ User can enter password
  ✓ User can click login
  ✓ User is redirected to dashboard
```

### From QTest Cases

```
Extract these fields:
├── Test Case Name
├── Test Objective
├── Preconditions
├── Test Steps
├── Expected Results
├── Test Data
├── Priority
└── Test Type (Manual/Automated)

Multiple test cases in one suite can generate multiple test methods.
```

### From API Specification (OpenAPI/Swagger)

```
Extract these fields:
├── Endpoint Path (e.g., /api/users)
├── HTTP Method (GET, POST, PATCH, DELETE)
├── Request Parameters
├── Request Body Schema
├── Response Schema
├── Status Codes
├── Authentication Requirements
└── Rate Limiting Information

Example:
POST /api/users
  Request: { name, email, password }
  Response: 201 { id, name, email }
  Errors: 400 (validation), 409 (duplicate)
```

### From User Stories (Gherkin)

```
Extract these fields:
├── Feature Name
├── Scenario Title
├── Given (preconditions)
├── When (actions)
├── Then (assertions)

Example:
Feature: User Login
  Scenario: Login with valid credentials
    Given user is on login page
    When user enters email and password
    And user clicks login
    Then user is redirected to dashboard
```

---

## 🔄 Input Normalization

Normalize all inputs to standard format:

```javascript
{
  sourceType: "JIRA" | "QTest" | "API" | "UserStory" | "HTML" | "Direct",
  testType: "UI" | "API" | "Hybrid",
  requirement: {
    title: "Test title",
    description: "Full description",
    scenarios: [
      {
        name: "Scenario 1",
        preconditions: "Setup required",
        steps: ["Step 1", "Step 2"],
        expectedResults: "Expected outcome",
        testData: {},
        priority: "critical" | "high" | "medium" | "low"
      }
    ],
    acceptanceCriteria: ["Criterion 1", "Criterion 2"],
    tags: ["@smoke", "@regression"],
    attachments: [...]
  },
  metadata: {
    sourceId: "JIRA-123 or URL",
    sourceUrl: "Full URL to source",
    retrievedAt: "ISO timestamp",
    version: "Latest"
  }
}
```

---

## 📊 Input Analysis

### Analysis Steps

```
1. Identify Input Type
   └─ Determine source category

2. Extract Content
   └─ Pull relevant fields

3. Normalize Format
   └─ Convert to standard structure

4. Validate Completeness
   └─ Check all required fields present

5. Identify Test Scenarios
   └─ Count scenarios, categorize

6. Detect Test Type
   └─ UI / API / Hybrid

7. Extract Test Data
   └─ Gather test data requirements

8. Identify Dependencies
   └─ Check prerequisite setups
```

---

## 🎯 Scenario Extraction

Convert extracted content to scenarios:

```javascript
// INPUT
{
  title: "User Login",
  description: "User can log in with email",
  acceptanceCriteria: [
    "User can enter email",
    "User can enter password",
    "Valid credentials redirect to dashboard",
    "Invalid credentials show error"
  ]
}

// EXTRACTED SCENARIOS
[
  {
    name: "Login with valid credentials",
    steps: ["Navigate to login", "Enter email", "Enter password", "Click login"],
    expectedResult: "Redirected to dashboard",
    priority: "critical"
  },
  {
    name: "Login with invalid credentials",
    steps: ["Navigate to login", "Enter email", "Enter bad password", "Click login"],
    expectedResult: "Error message displayed",
    priority: "high"
  }
]
```

---

## 🔍 HTML Input Processing

### For HTML Source Code

```html
<!-- INPUT: Raw HTML -->
<form id="login-form">
  <input data-testid="email" type="email" placeholder="Email" />
  <input data-testid="password" type="password" />
  <button type="submit">Login</button>
</form>

<!-- EXTRACTED ELEMENTS -->
{
  testType: "UI",
  elements: [
    {
      selector: "[data-testid='email']",
      type: "input",
      attributes: { type: "email", placeholder: "Email" }
    },
    {
      selector: "[data-testid='password']",
      type: "input",
      attributes: { type: "password" }
    },
    {
      selector: "button[type='submit']",
      type: "button",
      content: "Login"
    }
  ]
}

<!-- GENERATED SCENARIOS -->
- Test email input accepts valid email
- Test password input masks input
- Test login button redirects on valid submit
- Test error display on invalid credentials
```

---

## 📋 Input Report Format

Generate this report after input detection:

```
═══════════════════════════════════════════════════
📥 INPUT DETECTION REPORT
═══════════════════════════════════════════════════

Source Information:
  Type: JIRA
  ID: PROJ-1234
  URL: https://jira.example.com/browse/PROJ-1234
  Status: ✓ Accessible

Content Extraction:
  Title: "User Login Functionality"
  Description: "Implement user authentication with email/password"
  Priority: ✓ Critical

Test Type Detected: UI (Web Application)

Scenarios Identified: 3
  1. Login with valid credentials
  2. Login with invalid password
  3. Account lockout after failed attempts

Test Data Required: 
  ✓ Valid user credentials
  ✓ Invalid passwords
  ✓ Account lockout threshold

Dependencies:
  ✓ User registration (prerequisite)
  ✗ No external API calls required
  ✓ Database access for user records

Normalized Format:
  Ready for scenario generation ✓

Recommendations:
  - Consider testing with multiple credential types
  - Add performance test for login under load
  - Include 2FA scenarios if applicable

═══════════════════════════════════════════════════
```

---

## 🚫 Halt Conditions

Halt input detection if:

1. ❌ Source is inaccessible or empty
2. ❌ Format is unrecognized or corrupted
3. ❌ Required fields are missing
4. ❌ No scenarios can be extracted
5. ❌ Test type cannot be determined
6. ❌ Input data is ambiguous

**On Halt**: Show error, list accepted formats, request corrected input.

---

## ✅ Success Criteria

Input detection is successful when:

✅ Source identified and verified  
✅ Content successfully extracted  
✅ Normalized to standard format  
✅ Scenarios clearly identified  
✅ Test type determined  
✅ Report generated and validated  
✅ No ambiguities remain  
✅ Ready for scenario generation  

