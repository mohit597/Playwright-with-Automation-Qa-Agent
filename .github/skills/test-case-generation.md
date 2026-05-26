# Test Case Generation Skills & Best Practices

## Overview

This document provides advanced techniques and best practices for generating comprehensive test cases for InvenTree inventory management system. It covers UI test design, API test design, and domain-specific considerations.

## Table of Contents

1. [Core Principles](#core-principles)
2. [UI Test Design](#ui-test-design)
3. [API Test Design](#api-test-design)
4. [Cross-functional Workflows](#cross-functional-workflows)
5. [Data-Driven Testing](#data-driven-testing)
6. [Edge Cases & Boundary Testing](#edge-cases--boundary-testing)
7. [InvenTree Domain Knowledge](#inventree-domain-knowledge)
8. [Test Organization](#test-organization)

---

## Core Principles

### 1. Comprehensive Coverage

Every test case should consider:

```
├── Positive Path
│   └── Happy path with valid data
│
├── Negative Paths
│   ├── Missing required fields
│   ├── Invalid data types
│   ├── Unauthorized access
│   ├── Permission violations
│   └── Business rule violations
│
├── Edge Cases
│   ├── Boundary values
│   ├── Special characters
│   ├── Long strings
│   ├── Empty/null values
│   └── Concurrent operations
│
└── Cross-functional
    ├── Multi-step workflows
    ├── Related features
    ├── Data dependencies
    └── Integration points
```

### 2. Business Logic First

Understand the **why** before testing the **what**:

```
Feature: User wants to manage parts in inventory
↓
Business Rules: Parts must have category, names must be unique per category
↓
Valid Workflows: Create → Add params → Create stock → Track changes
↓
Invalid Scenarios: Duplicate names, missing categories, invalid stock locations
↓
Test Cases: Comprehensive scenarios covering all above
```

### 3. Selectivity & Efficiency

Focus on coverage without redundancy:

```
✓ Test each unique user path once
✓ Test error conditions with one example per error type
✓ Test boundaries once at the limit
✓ Test cross-functional flows end-to-end

✗ Avoid: Same path with different browser
✗ Avoid: Redundant error types
✗ Avoid: Testing implementation details
```

---

## UI Test Design

### 1. Selector Strategy (Robustness)

#### Most Reliable (Tier 1)
```
✓ data-testid="button-create"
  → page.locator('[data-testid="button-create"]')

✓ aria-label="Create Part"
  → page.locator('[aria-label="Create Part"]')

✓ aria-describedby="help-text"
  → page.locator('[aria-describedby="help-text"]')
```

#### Acceptable (Tier 2)
```
✓ Role-based with text
  → page.getByRole('button', { name: 'Create' })

✓ Class-based (stable)
  → page.locator('.btn-primary')

✓ ID (if not frequently changes)
  → page.locator('#create-form')
```

#### Fragile (Tier 3 - Avoid)
```
✗ XPath: //div[@class='form']/button[1]
  → Implementation dependent

✗ Index-based: li:nth-child(3)
  → Order dependent

✗ Visual position: div:has-text('text') > button:first-child
  → Brittle and slow
```

### 2. Positive Test Case Pattern

```markdown
# Test Case: Feature - Happy Path

## Scenario
User performs action with valid data

## Preconditions
- Data exists
- User has permissions
- System in normal state

## Test Steps
1. Nav to feature
   → Verify page loaded

2. Trigger action
   → Verify form/modal appears

3. Fill valid data
   → Verify all fields accept input

4. Submit
   → Verify success feedback

5. Verify result
   → Verify UI updated
   → Verify data persisted

## Expected Results
- Action completed successfully
- User receives confirmation
- UI reflects new state
- Data accessible for next action
```

### 3. Negative Test Case Pattern

```markdown
# Test Case: Feature - Error Handling

## Scenario
User action fails due to violation

## Test Steps
1. Attempt action with invalid data
   → Specify exact violation

2. Submit
   → Verify form NOT submitted

## Expected Results
- Error message displayed specifically
- Field highlighted with error
- No data created/modified
- User can correct and retry
- Detailed, actionable error message

## Error Types to Cover
- Missing required field
- Invalid data type
- Business rule violation
- Duplicate unique constraint
- Link to non-existent resource
```

### 4. Edge Case Pattern

```markdown
# Test Case: Feature - Edge Cases

## Boundaries
1. Minimum length input (1 char)
   → Should accept if min=1

2. Maximum length input (limit)
   → Should accept or truncate with message

3. Over-length input (> limit)
   → Should reject with clear error

## Special Characters
1. ASCII special: @# $%^&*()
2. Unicode: émojis, accents
3. SQL injection: ' OR '1'='1
4. XSS attempts: <script>alert()</script>

## Values
1. Negative numbers (if applicable)
2. Zero (if applicable)
3. Very large numbers (2^31, etc.)
4. Null/undefined/empty

## Behavior
1. Whitespace: Leading/trailing spaces
2. Case sensitivity: UPPER, lower, MiXeD
3. Duplicate values (if unique constraint)
```

### 5. Cross-Functional Pattern

```markdown
# Test Case: Feature - Cross-Functional Flow

## Scenario
Complete workflow spanning multiple related features

## Prerequisites
- Base data created
- Related features available

## Flow Steps

### Step 1: Initial Action
1. Create entity
2. Verify created

### Step 2: Enhancement
1. Add related data
2. Establish relationships
3. Verify all linked

### Step 3: Verification
1. View via different feature
2. Verify data integrity
3. Check all relationships

### Step 4: Modification
1. Update original entity
2. Verify related data updates
3. Check cascading effects

## Expected Results
- All features work in harmony
- Data consistency maintained
- No orphaned records
- Relationships bidirectional where expected
```

### 6. Form Validation Pattern

```markdown
# Test Case: Form Validation

## Field-Level Tests
1. Required field validation
   - Empty → Error
   - Filled → No error

2. Type validation
   - Text in number field → Error
   - Correct type → No error

3. Length validation
   - Too short → Error
   - Within range → Accepted
   - Too long → Error or truncated

4. Pattern validation
   - Email invalid format → Error
   - Valid email → Accepted
   - Date invalid format → Error

## Form-Level Tests
1. Interdependent fields
   - Field A required when Field B = X
   - Field A optional when Field B = Y

2. Conditional visibility
   - Option selected → Related field shows
   - Option deselected → Related field hidden

3. Submit state
   - Incomplete form → Submit disabled
   - Complete form → Submit enabled
   - Processing → Submit disabled, loader shown

## Cleanup & State
- Form clears after successful submission
- Form retains data on validation error
- Form can be reset or cancelled
- Navigation warns if unsaved changes
```

### 7. Navigation Pattern

```markdown
# Test Case: Navigation

## Menu Navigation
1. Click menu item
   → Verify correct page loads
   → Verify URL updates
   → Verify active menu state

2. Verify breadcrumb
   → Breadcrumb reflects path
   → Breadcrumb clickable and functional

3. Verify page title
   → Title matches menu item
   → Page header matches title

## Cross-page Navigation
1. Navigation between related pages
   → Previous/Next buttons work
   → Links functional
   → URL parameters preserved where needed

2. Redirects
   → After successful action → Redirected correctly
   → After login → Redirected to requested page
   → After logout → Redirected to login

## Back/Forward Buttons
1. Browser back button
   → Returns to previous page
   → Page state partially restored (per browser default)

2. Browser forward button
   → Returns to next page (if backed)
```

---

## API Test Design

### 1. CRUD Operation Pattern

```markdown
# Create (POST)
- Valid data → 201 Created + resource in response
- Invalid data → 400 Bad Request + error details
- Missing required → 400 Bad Request
- Duplicate unique → 409 Conflict or 400

# Read (GET)
- Existing resource → 200 OK + resource data
- Non-existent → 404 Not Found
- List endpoint → 200 OK + paginated array
- Filter parameters → Correct subset returned

# Update (PUT/PATCH)
- Valid data → 200 OK + updated resource
- Invalid data → 400 Bad Request
- Non-existent resource → 404 Not Found
- Partial update → Correct fields updated

# Delete (DELETE)
- Existing resource → 204 No Content (or 200 {})
- Non-existent → 404 Not Found
- Related data → Cascade or integrity error
- Post-delete GET → 404 Not Found
```

### 2. Authentication & Authorization

```markdown
# Missing Authentication
- No token → 401 Unauthorized
- No auth header → 401 Unauthorized
- Empty token → 401 Unauthorized

# Invalid Authentication
- Expired token → 401 Unauthorized
- Tampered token → 401 Unauthorized
- Wrong algorithm → 401 Unauthorized

# Insufficient Permissions
- User lacks permission → 403 Forbidden
- Role doesn't grant access → 403 Forbidden
- Scope insufficient → 403 Forbidden

# Validation
- Every endpoint requires auth (except login, register)
- Every endpoint checks permissions
- User can only access own data (unless admin)
- Rate limiting respected
```

### 3. Input Validation Pattern

```markdown
# Type Validation
- String in integer field → 400 Bad Request
- Object where array expected → 400 Bad Request
- Invalid enum value → 400 Bad Request

# Required Field Validation
- Omitted required field → 400 Bad Request with field name
- null for required field → 400 Bad Request
- Empty string for required → 400 Bad Request

# Length Validation
- String too short → 400 Bad Request
- String too long → 400 Bad Request
- Array too many items → 400 Bad Request
- Array too few items → 400 Bad Request

# Format Validation
- Email invalid format → 400 Bad Request
- Date invalid format → 400 Bad Request
- UUID invalid format → 400 Bad Request
- URL invalid format → 400 Bad Request

# Relationship Validation
- FK to non-existent resource → 400/404 depending on API
- Circular reference → 400/409
- Invalid relationship type → 400
```

### 4. Response Schema Pattern

#### Response Header Validation
```
✓ Content-Type: application/json
✓ Content-Length: numeric
✓ Server: application-server-info
✓ X-Total-Count: pagination-info
✓ X-RateLimit-Remaining: rate-info
```

#### Response Body Validation
```
✓ Presence: Required fields exist
✓ Type: Each field correct type
✓ Format: Values in expected format
✓ Range: Numeric values in valid range
✓ Enum: Categorical values in allowed set
✓ Pattern: Strings match pattern
✓ Relationship: Referenced IDs exist
```

#### Pagination Response
```
✓ Array of items
✓ Count total available
✓ Has next/previous URLs
✓ Correct limit applied
✓ Correct offset applied
✓ Items in expected order
```

### 5. Status Code Coverage

```markdown
# Success Codes
- 200 OK: GET, successful PUT/PATCH
- 201 Created: POST successful
- 202 Accepted: Async operation accepted
- 204 No Content: DELETE successful

# Client Error Codes
- 400 Bad Request: Validation error
- 401 Unauthorized: No/invalid auth
- 403 Forbidden: Auth OK but no permission
- 404 Not Found: Resource doesn't exist
- 409 Conflict: Business rule violation
- 422 Unprocessable: Semantic error
- 429 Too Many Requests: Rate limited

# Server Error Codes
- 500 Internal: Unexpected server error
- 501 Not Implemented: Feature not available
- 503 Service Unavailable: Temporarily down
```

### 6. Data-Driven API Testing

```markdown
# Parameterized Testing

## Test Matrix Format
| Scenario | Input | Status | Assertion |
|----------|-------|--------|-----------|
| Valid | {valid data} | 201 | Resource created |
| Missing name | {no name field} | 400 | Error on name |
| Invalid FK | {category=999} | 400 | FK validation error |

## Implementation
```javascript
const testCases = [
  { name: "Valid", data: {...}, expected: 201 },
  { name: "Missing", data: {...}, expected: 400 },
  { name: "Invalid", data: {...}, expected: 400 }
];

for (const testCase of testCases) {
  test(`Create - ${testCase.name}`, async () => {
    const response = await api.post('/parts', testCase.data);
    expect(response.status).toBe(testCase.expected);
  });
}
```
```

### 7. Business Logic Validation

```markdown
# Domain Rules Testing

## Part Management
1. Unique constraint per category
   - Two parts same name, different categories → 201 each
   - Two parts same name, same category → 400 conflict

2. Category parameter validation
   - Part must have allowed parameter types
   - Invalid parameter type → 400

3. Stock allocation
   - Cannot allocate more than available → 400
   - Available decreases on allocation → Verified

## Workflow Validation
1. State transitions
   - Part draft → Part active → Part obsolete
   - Invalid transition → 400 or skip silently

2. Cascading operations
   - Delete part → Delete related stock? Or error?
   - Documented behavior expected

3. Audit trail
   - Each change recorded with timestamp
   - User attribution tracked
   - Immutable history maintained
```

---

## Cross-functional Workflows

### 1. Part Creation to Stock Management

```
Workflow: Create Part → Add Parameters → Create Stock → Verify

Step 1: Create Part
  - POST /api/parts/
  - Name: "Test-Resistor"
  - Category: "Electronics"
  - Expect: 201, with ID

Step 2: Get Part Parameters Template
  - GET /api/part/category/{category}/parameters
  - Identify required parameters

Step 3: Add Parameter Values
  - PUT /api/parts/{part_id}/parameters
  - Voltage: "5V"
  - Current: "2A"
  - Expect: 200

Step 4: Create Stock Location
  - GET /api/stock/location/
  - Find "Component Bin" or create new

Step 5: Create Stock Item
  - POST /api/stock/
  - part_id: {part_id}
  - location: {location_id}
  - quantity: 100
  - Expect: 201

Step 6: Verify Across APIs
  - GET /api/parts/{part_id}/ → Parameters present
  - GET /api/stock/?part={part_id} → Stock present
  - GET /api/part/category/1/ → Part appears in category

Assertions:
  - All related data consistent
  - No orphaned records
  - Relationships bidirectional
  - Quantities accurate
```

### 2. Category Hierarchy With Parameters

```
Workflow: Create Category → Set Parameter Template → Create Parts → Verify

Step 1: Create Parent Category
  - POST /api/part/category/
  - Name: "Electronics"

Step 2: Create Child Category
  - POST /api/part/category/
  - Name: "Resistors"
  - Parent: Electronics ID

Step 3: Add Category Parameters
  - POST /api/part/category/{category}/parameter_templates/
  - Add required parameters for child

Step 4: Create Parts in Child Category
  - Verify parameter templates inherited
  - Create multiple parts
  - All must provide inherited parameters

Step 5: Verify Hierarchy
  - GET category shows all parts
  - Parts show path: Electronics > Resistors
  - Parameters correctly inherited
  - Parameter values specific to each part

Assertions:
  - Hierarchy respected
  - Parameter inheritance working
  - Data integrity maintained
```

### 3. Permission-Based Access

```
Workflow: Create Resource → Test Different Roles → Verify Access

Step 1: Setup Users
  - Admin user
  - Regular user
  - Read-only user
  - No-access user

Step 2: Create Resource as Admin
  - Create part with admin token

Step 3: Test Read Access
  - Admin: GET → 200
  - Regular: GET → 200
  - Read-only: GET → 200
  - No-access: GET → 403

Step 4: Test Update Access
  - Admin: PUT → 200
  - Regular: PUT → 200
  - Read-only: PUT → 403
  - No-access: PUT → 403

Step 5: Test Delete Access
  - Admin: DELETE → 204
  - Others: DELETE → 403

Step 6: Recreate and Retry
  - Verify permissions consistent
  - Verify role-based behavior
```

---

## Data-Driven Testing

### 1. Test Matrix Design

```markdown
# Test Data Matrix

| ID | Scenario | Input | Expected | Notes |
|----|----------|-------|----------|-------|
| 1 | Valid create | {valid data} | 201 | Happy path |
| 2 | Min length | {name: "A"} | 201 | Boundary |
| 3 | Max length | {name: 100 chars} | 201 | Boundary |
| 4 | Over length | {name: 101 chars} | 400 | Boundary violation |
| 5 | Empty name | {name: ""} | 400 | Validation |
| 6 | Null name | {name: null} | 400 | Validation |
| 7 | Missing name | {} | 400 | Required |
| 8 | Dup name same cat | {name: existing} | 400 | Unique constraint |
| 9 | Dup name diff cat | {name: existing, cat: 2} | 201 | Allowed |
| 10 | Invalid cat | {category: 999} | 400 | FK validation |
```

### 2. Parameterized Test Implementation

```javascript
// Example: Data-driven part creation

const testData = [
  {
    name: "Valid",
    data: { name: "Part-A", category: 1 },
    expected: { status: 201, hasId: true }
  },
  {
    name: "Missing name",
    data: { category: 1 },
    expected: { status: 400, error: "name" }
  },
  {
    name: "Invalid category",
    data: { name: "Part-B", category: 999 },
    expected: { status: 400, error: "category" }
  }
];

for (const test of testData) {
  test(`Create part - ${test.name}`, async () => {
    const response = await api.post('/api/parts/', test.data);
    expect(response.status).toBe(test.expected.status);

    if (test.expected.hasId) {
      expect(response.data.id).toBeDefined();
    }

    if (test.expected.error) {
      expect(response.data).toHaveProperty(test.expected.error);
    }
  });
}
```

---

## Edge Cases & Boundary Testing

### 1. String Boundaries

```markdown
# String Field Testing

| Test | Value | Length | Expected |
|------|-------|--------|----------|
| Empty | "" | 0 | 400 (required) or 201 (optional) |
| Min | "A" | 1 | 201 (if min=1) |
| Normal | "Test Part" | 9 | 201 |
| Max | "A" * 255 | 255 | 201 (if max=255) |
| Over | "A" * 256 | 256 | 400 (if max=255) |
| Spaces | "  Test  " | 10 | 201 (trimmed or as-is) |
| Unicode | "Tëst Pàrt" | 9 | 201 (preserved) |
| Special | "Test-Part_#1" | 12 | 201 (if allowed) |
```

### 2. Numeric Boundaries

```markdown
# Numeric Field Testing

| Test | Value | Expected |
|------|-------|----------|
| Negative | -1 | 400 (if unsigned) |
| Zero | 0 | 201 (if zero allowed) |
| Min | 1 | 201 |
| Normal | 100 | 201 |
| Max | 2147483647 | 201 (if 32-bit int) |
| Over | 2147483648 | 400 or overflow |
| Float | 1.5 | 400 (if int field) |
| Exponential | 1e10 | 201 (if allowed) |
```

### 3. Date/Time Boundaries

```markdown
# DateTime Field Testing

| Test | Value | Expected |
|------|-------|----------|
| Past | 1970-01-01 | 201 (if allowed) |
| Historical | 2000-01-01 | 201 (if allowed) |
| Today | 2024-01-15 | 201 |
| Future | 2099-12-31 | 201 (if allowed) |
| Invalid | "not-a-date" | 400 |
| Wrong format | 2024/01/15 | 400 (if ISO expected) |
| Midnight | 2024-01-15T00:00:00Z | 201 |
| End day | 2024-01-15T23:59:59Z | 201 |
```

### 4. Concurrent Operations

```markdown
# Concurrency Testing

# Scenario: Two users create same part simultaneously
1. User A: POST /api/parts/ {name: "Part-X", category: 1}
2. User B: POST /api/parts/ {name: "Part-X", category: 1} (simultaneously)

Expected Outcomes A:
- One succeeds with 201
- One fails with 409 Conflict or 400 unique violation
- OR both succeed (application handles concurrency)

Test Implementation:
```javascript
const results = await Promise.all([
  api.post('/api/parts/', data),
  api.post('/api/parts/', data)
]);

// Verify one succeeds, one fails
const statuses = results.map(r => r.status);
expect(statuses).toContain(201);
expect(statuses).toContain(400 || 409);
```
```

---

## InvenTree Domain Knowledge

### 1. Part System

```markdown
# Part Entity Structure

- ID (auto)
- Name (required, unique per category)
- Category (required, FK)
- Description (optional)
- Keywords (optional, searchable)
- Variant of (optional, FK to parent part)
- Supplier information
- Images/Attachments
- Active status

# Part Parameters
- Template per category
- Each part must define values for category parameters
- Parameter inheritance from parent category
- Validation against category constraints

# Part Serial Numbers
- Optional, depends on model
- Unique or sequential
- Used for tracking/warranty
```

### 2. Stock/Inventory System

```markdown
# Stock Item Structure

- Part (FK, required)
- Location (FK, required)
- Quantity (required, ≥ 0)
- Allocated (≥ 0, ≤ Quantity)
- Available = Quantity - Allocated
- Last counted (timestamp)
- Status (In Stock, Low Stock, Out of Stock)

# Stock Transfers
- From location → To location
- Reduce quantity in source
- Increase in destination
- Audit trail maintained

# Stock Allocations
- Reserved for orders/builds
- Cannot exceed available quantity
- Release when order cancelled
- Track usage by order/build
```

### 3. Category System

```markdown
# Category Hierarchy

- Parent/child relationships
- Flat for top-level, nested possible
- Each category can have unique parameters
- Parameter template inheritance
- Parts inherit category structure

# Category Parameters

- Defined per category
- Child categories inherit parent parameters
- Each part specifies values
- Used for categorization and filtering
- Type validation enforced
```

### 4. Common Validation Rules

```markdown
# Business Rules to Test

1. Part Name
   - Unique within category
   - Can be same in different categories
   - Cannot be empty
   - Reasonable length limit (255 chars typically)

2. Category
   - Must exist
   - Cannot be null/empty
   - Cannot create circular parent reference
   - Affects parameter requirements

3. Stock Quantity
   - Non-negative always
   - Allocated ≤ Quantity
   - Cannot allocate more than available
   - Transfer doesn't create/destroy quantity

4. Users & Permissions
   - Each action requires permission
   - User can create but not delete (typical)
   - Admin overrides permissions
   - Audit trail of changes

5. State Changes
   - Part: Draft → Active → Obsolete (one way)
   - Stock: Only quantity changes
   - Category: No changes once parts assigned (maybe)
```

### 5. Common Error Scenarios

```markdown
# Expected Error Cases

1. Duplicate Part Name in Category
   - Try create: "Resistor" in Electronics (already exists)
   - Expected: 409 Conflict or 400 Bad Request
   - Error message: "Part name already exists in this category"

2. Missing Required Category
   - Try create: Part without category
   - Expected: 400 Bad Request
   - Error: "category is required"

3. Invalid Category Parameter
   - Category requires parameter "Voltage"
   - Try create: Part without Voltage value
   - Expected: 400 Bad Request
   - Error: "Missing required parameter: Voltage"

4. Insufficient Stock
   - Try allocate: 100 units when only 50 available
   - Expected: 400 or 409
   - Error: "Insufficient stock available"

5. Non-existent Location
   - Try create stock: location_id=999
   - Expected: 400 or 404
   - Error: "Location does not exist"
```

---

## Test Organization

### 1. File Structure

```
testcases/
├── ui/
│   ├── parts-crud.md
│   ├── parts-parameters.md
│   ├── stock-management.md
│   ├── category-hierarchy.md
│   ├── user-permissions.md
│   └── cross-functional-workflows.md
│
└── api/
    ├── parts-crud-api.md
    ├── parts-parameters-api.md
    ├── stock-api.md
    ├── category-api.md
    ├── auth-permissions-api.md
    └── error-handling-api.md
```

### 2. Test Case Naming Convention

```markdown
# UI Tests
TC-UI-{FEATURE}-{NUMBER}
TC-UI-PARTS-001 (Create part - positive)
TC-UI-PARTS-002 (Create part - missing name)
TC-UI-STOCK-001 (Stock allocation - valid)

# API Tests
TC-API-{FEATURE}-{OPERATION}
TC-API-PARTS-CREATE-001 (Create - valid)
TC-API-PARTS-READ-001 (List - pagination)
TC-API-AUTH-001 (Missing token)

# Cross-functional
TC-CF-{WORKFLOW}-{NUMBER}
TC-CF-PART-TO-STOCK-001 (Complete part lifecycle)
```

### 3. Test Case Grouping

```markdown
# Group by Feature Impact

## Critical Path Tests
- Part creation (blocks all other features)
- Stock creation (primary inventory feature)
- Category setup (required for parts)
- User authentication (required for all access)

## Core CRUD Tests
- Part CRUD
- Stock CRUD
- Category CRUD
- User CRUD (admin)

## Advanced Features
- Parameters & templates
- Serial numbers
- Allocations
- Transfers

## Integration Tests
- Multi-step workflows
- Cross-feature interactions
- Data consistency
- State management

## Boundary & Error Tests
- Input validation
- Business rule violations
- Permission checks
- Resource limits
```

### 4. Test Execution Strategy

```markdown
# Recommended Execution Order

1. Setup Tests (Once)
   - Create categories
   - Create users/permissions
   - Prepare reference data

2. Smoke Tests (Quick validation)
   - Basic CRUD for each entity
   - Happy path scenarios
   - Core functionality works

3. Feature Tests (Comprehensive)
   - All positive scenarios
   - All negative scenarios
   - All edge cases per feature

4. Integration Tests (End-to-end)
   - Cross-functional workflows
   - Data consistency checks
   - Multi-user scenarios

5. Performance Tests (If applicable)
   - Load testing
   - Response times
   - Concurrent users

6. Cleanup Tests (Once)
   - Remove test data
   - Reset to baseline
   - Verify cleanup successful
```

---

## Quality Assurance Checklist

Every test case must have:

- ✅ Unique ID (TC-TYPE-FEATURE-NUMBER)
- ✅ Clear scenario description
- ✅ Specific preconditions
- ✅ Numbered, actionable steps
- ✅ Explicit expected results
- ✅ Proper selectors (data-testid preferred for UI)
- ✅ Error scenarios included
- ✅ Edge cases identified
- ✅ Cross-functional dependency notes
- ✅ Assertion strategies documented
- ✅ Data examples provided
- ✅ Business logic validated
- ✅ Reviewer comments/notes included
- ✅ Related tests cross-referenced

## Anti-Patterns to Avoid

- ❌ Vague scenario descriptions
- ❌ Ambiguous expected results
- ❌ Brittle selectors (order-dependent, XPath)
- ❌ Hard-coded waits
- ❌ Copy-paste without customization
- ❌ Missing error scenarios
- ❌ Ignoring edge cases
- ❌ No precondition documentation
- ❌ Unclear assertion messages
- ❌ Orphaned test cases (no references)

---

**Last Updated**: April 14, 2026
**Domain**: InvenTree Inventory Management
**Format**: Markdown (.md)
**Status**: Production Ready ✅
