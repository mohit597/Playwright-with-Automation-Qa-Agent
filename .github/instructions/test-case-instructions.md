# Test Case Generation Instructions

## Overview

This document provides detailed instructions for generating professional test cases for InvenTree. The Test Case Architect agent generates test cases in markdown format based on requirements, understanding core CRUD workflows, edge cases, and business logic.

## Input Format

When requesting test cases, provide:

```
Requirement: [Feature description]
Folder: testcases/ui/ or testcases/api/
URL: [Application URL or API endpoint]
```

### Example Input

```
Requirement: "Create a comprehensive test suite for Part CRUD operations with category parameters"
Folder: testcases/ui/
URL: https://demo.inventree.org/parts/
```

## Test Case Output Format

### Markdown Structure

All test cases are generated in Markdown format with consistent structure:

```markdown
# Test Case: {Feature Name} - {Scenario}

## Test ID
TC-{FEATURE}-{NUMBER}

## Type
UI / API

## Priority
Critical / High / Medium / Low

## Scenario Description
Brief description of what is being tested

## Preconditions
- Prerequisites for test execution
- Data setup requirements
- User permissions needed

## Test Steps
1. Navigate to [page/endpoint]
2. Click on [element]
3. Fill [field] with [value]
4. Verify [condition]

## Expected Results
- Expected outcome 1
- Expected outcome 2
- URL should contain: [pattern]
- Message displayed: [exact text]

## Edge Cases/Variations
- Variation 1: When [condition], then [result]
- Variation 2: With [data], expect [behavior]

## Related Tests
- [Cross-functional dependency]
- [Related test ID]

## Notes
[Additional context, known issues, or implementation notes]
```

## Test Case Categorization

### UI Tests (testcases/ui/)

#### 1. Positive Test Cases
**Purpose**: Verify happy path scenarios
**Scope**: Standard workflows, valid inputs

```markdown
# Test Case: Part Creation - Valid Submission
## Scenario
User creates a new part with valid data
## Test Steps
1. Navigate to Parts section
2. Click "Create New Part"
3. Fill part name, category, supplier
4. Submit form
## Expected Results
- Part created successfully
- Redirected to part detail page
- Part appears in parts list
```

#### 2. Negative Test Cases
**Purpose**: Verify error handling
**Scope**: Invalid inputs, unauthorized access, missing data

```markdown
# Test Case: Part Creation - Missing Required Field
## Scenario
User attempts to create part without required field
## Test Steps
1. Navigate to Part creation form
2. Leave [Required Field] empty
3. Click Submit
## Expected Results
- Form validation error displayed
- Error message: "[Field] is required"
- Form remains on same page
- Data not submitted
```

#### 3. Edge Case Tests
**Purpose**: Verify boundary conditions
**Scope**: Special characters, length limits, special values

```markdown
# Test Case: Part Creation - Special Characters in Name
## Scenario
User creates part with special characters in name
## Test Steps
1. Enter part name: "Test-Part_#123@456"
2. Submit form
## Expected Results
- Part created with special characters preserved
- Name displayed correctly in list
- No encoding issues in API response
```

#### 4. Cross-functional Tests
**Purpose**: Verify multi-step workflows
**Scope**: Related operations across features

```markdown
# Test Case: Complete Part Lifecycle
## Scenario
Full workflow: Create part → Add parameters → Create stock → Verify in category

## Test Steps
1. Create new part in Electronics category
2. Add parameter "Voltage: 5V"
3. Create stock location for the part
4. Search part in Electronics category
5. Verify part with parameters appears

## Expected Results
- Part visible in category
- Parameters displayed in detail view
- Stock quantity shows in list
```

#### 5. Form Validation Tests
**Purpose**: Verify form behavior
**Scope**: Field validation, dependencies, conditional display

```markdown
# Test Case: Form Field Validation
## Scenario
Test form field restrictions and validations
## Test Steps
1. Enter invalid data in fields
2. Check field dependencies
3. Verify conditional field visibility

## Expected Results
- Validation messages appear on blur
- Related fields enable/disable correctly
- Submit button disabled until valid
```

#### 6. Navigation Tests
**Purpose**: Verify page flow
**Scope**: Menu navigation, page transitions, redirects

```markdown
# Test Case: Navigation Flow
## Scenario
User navigates through application menu
## Test Steps
1. Click main menu item
2. Verify page title updates
3. Check breadcrumb trail
4. Navigate back using breadcrumb

## Expected Results
- Each menu item loads correct page
- Page content matches menu selection
- Breadcrumb accurately reflects path
```

### API Tests (testcases/api/)

#### 1. CRUD Operations
**Purpose**: Verify Create, Read, Update, Delete
**Scope**: Full lifecycle of resource

```markdown
# Test Case: API - Create Part (POST)
## Test ID
TC-API-PART-001

## Type
API - Create

## Endpoint
POST /api/parts/

## Preconditions
- Valid API token provided
- User has permission to create parts

## Test Data
```json
{
  "name": "Test Part",
  "category": 1,
  "description": "Test description",
  "supplier": "Test Supplier"
}
```

## Expected Results
- Status Code: 201 Created
- Response includes: id, name, category, timestamp
- Part appears in GET /api/parts/

## Related Tests
- TC-API-PART-002 (Read)
- TC-API-PART-003 (Update)
```

#### 2. Invalid Authentication
**Purpose**: Verify auth failure handling
**Scope**: Missing token, expired token, insufficient permissions

```markdown
# Test Case: API - Missing Authorization Header
## Test ID
TC-API-AUTH-001

## Endpoint
GET /api/parts/

## Test Data
- Request WITHOUT "Authorization" header

## Expected Results
- Status Code: 401 Unauthorized
- Error message: "Authentication credentials were not provided"
- No data returned

## Related Tests
- TC-API-AUTH-002 (Invalid token)
- TC-API-AUTH-003 (Expired token)
```

#### 3. Input Validation
**Purpose**: Verify request validation
**Scope**: Missing fields, invalid data types, constraint violations

```markdown
# Test Case: API - Create Part - Missing Required Field
## Test ID
TC-API-PART-VAL-001

## Endpoint
POST /api/parts/

## Test Data
```json
{
  "category": 1,
  "description": "Missing name field"
}
```

## Expected Results
- Status Code: 400 Bad Request
- Error field: "name"
- Message: "This field is required"
- Part not created
```

#### 4. Status Code Scenarios
**Purpose**: Verify appropriate HTTP status codes
**Scope**: Success, client errors, server errors

```markdown
# Test Case: API - HTTP Status Code Coverage

## Scenarios
1. GET existing resource → 200 OK
2. POST new resource → 201 Created
3. PUT resource → 200 OK
4. DELETE resource → 204 No Content
5. Missing resource → 404 Not Found
6. Invalid data → 400 Bad Request
7. No auth → 401 Unauthorized
8. No permission → 403 Forbidden
```

#### 5. Response Schema Validation
**Purpose**: Verify response structure
**Scope**: Field presence, data types, nested objects

```markdown
# Test Case: API - Response Schema Validation
## Test ID
TC-API-SCHEMA-001

## Request
GET /api/parts/1/

## Expected Response Structure
```json
{
  "id": "number",
  "name": "string",
  "category": "number",
  "description": "string",
  "supplier": "object",
  "parameters": "array",
  "created": "datetime_string",
  "updated": "datetime_string"
}
```

## Assertions
- All required fields present
- Data types match spec
- No extra fields introduced
```

#### 6. Boundary Testing
**Purpose**: Verify limits and constraints
**Scope**: Maximum values, minimum values, special constraints

```markdown
# Test Case: API - Part Name Length Boundary
## Test ID
TC-API-PART-BOUND-001

## Endpoint
POST /api/parts/

## Test Scenarios
1. Name length = 0 → Status: 400
2. Name length = 1 → Status: 201
3. Name length = 255 → Status: 201
4. Name length = 256 → Status: 400

## Expected Results
- Boundary values properly enforced
- Clear error messages for violations
```

#### 7. Data-Driven Testing
**Purpose**: Verify multiple data scenarios
**Scope**: Parameterized tests, matrix testing

```markdown
# Test Case: API - Create Part - Data-Driven
## Test ID
TC-API-PART-DATA-001

## Test Matrix
| Name | Category | Expected Status | Notes |
|------|----------|-----------------|-------|
| "Part A" | 1 | 201 | Valid |
| "Part B" | "invalid" | 400 | Invalid category |
| "" | 1 | 400 | Empty name |
| "Part C" | null | 400 | Missing category |

## Execution
- Run all rows sequentially
- Verify each status code
- Check error messages
```

#### 8. Business Logic Validation
**Purpose**: Verify domain-specific rules
**Scope**: Inventory constraints, workflow rules, permissions

```markdown
# Test Case: API - Part Lifecycle Validation
## Test ID
TC-API-PART-BIZ-001

## Scenarios
1. Cannot delete part with active stock → Status: 409
2. Cannot move part to archived category if in use → Status: 409
3. Part parameter must match category parameter template → Status: 400

## Expected Results
- Business rules enforced
- Meaningful error messages
- Data integrity maintained
```

## UI Test Best Practices

### Selector Strategy

```markdown
## Selectors Used

### Preferred (Most Reliable)
- data-testid="create-button" → [data-testid="create-button"]
- aria-label="Part Name" → [aria-label="Part Name"]

### Acceptable
- class="btn-primary" → .btn-primary
- id="part-form" → #part-form

### Role-based (Robust)
- Role: button with text "Submit" → button:has-text("Submit")

### Avoid
- XPath: //div[@id='main']/div[2]/button[1]
- Selectors depending on order
- Implementation-specific classes
```

### Wait Strategies

```markdown
## Wait Strategies

### Correct Approach
- Wait for element visibility
- Wait for specific text content
- Wait for HTTP response

### Example
```
1. Click "Create Part" button
2. Wait for form to appear (e.g., wait for input[name="name"])
3. Fill required fields
4. Wait for submit button to enable
5. Click submit
6. Wait for success message or redirect
```

### Avoid
- Hard-coded sleep: await page.waitForTimeout(5000)
- Waiting for generic element
- Not waiting for async operations
```

### Assertion Strategy

```markdown
## Assertions

### Clear and Specific
✓ "Part 'Test Part' successfully created" in success message
✓ URL contains "/parts/1/"
✓ Table row shows: [Test Part] [Electronics] [Active]

### Vague Assertions to Avoid
✗ "Page loaded"
✗ "No errors"
✗ "Button visible"

### Recommended Format
- Assert element property: value = expected
- Assert database state: part.category = chosen_category
- Assert UI state: success message visible
```

## API Test Best Practices

### Request Format

```markdown
## API Request Format

### HTTP Method & Endpoint
```
POST /api/parts/
GET /api/parts/1/
PUT /api/parts/1/
DELETE /api/parts/1/
```

### Headers
```
Authorization: Token {API_TOKEN}
Content-Type: application/json
Accept: application/json
```

### Request Body (when applicable)
```json
{
  "name": "value",
  "category": 1,
  "description": "value"
}
```
```

### Response Validation

```markdown
## Response Validation Format

### Status Code
- Expected: 201 Created

### Headers
- Content-Type: application/json

### Response Body
- Field presence check
- Data type validation
- Value range validation
- Relationship validation

### Example
```json
{
  "id": "Should be integer > 0",
  "name": "Should equal request value",
  "category": "Should reference valid category",
  "created": "Should be valid ISO datetime"
}
```
```

### Error Response Format

```markdown
## Error Response

### Failed Authentication
```
Status: 401 Unauthorized
{
  "detail": "Authentication credentials were not provided."
}
```

### Validation Error
```
Status: 400 Bad Request
{
  "name": ["This field is required."],
  "category": ["Invalid pk \"99\" - object does not exist."]
}
```

### Permission Error
```
Status: 403 Forbidden
{
  "detail": "You do not have permission to perform this action."
}
```
```

## InvenTree-Specific Test Scenarios

### Part Management Workflows

#### Part CRUD with Parameters
```markdown
## Cross-functional: Part with Parameters

1. Create part in "Electronics" category
2. Add parameter "Voltage" with value "5V"
3. Add parameter "Current" with value "2A"
4. Read part details
5. Verify parameters in response
6. Update parameter value to "10A"
7. Delete optional parameter
8. Verify final state
```

#### Part to Stock Workflow
```markdown
## Cross-functional: Part → Stock Management

1. Create part "Resistor-1K"
2. Create stock location "Bin-A"
3. Add 100 units to Bin-A
4. Create second location "Bin-B"
5. Transfer 50 units to Bin-B
6. Verify total stock still 100
7. Verify location distribution
```

### Category Hierarchy Tests

```markdown
## Category Management

- Create parent category "Electronics"
- Create child category "Microcontrollers"
- Add category parameters
- Create part in child category
- Verify inheritance rules
```

## Test Execution Considerations

### Test Data Requirements

```markdown
## Data Setup

### Pre-test Data
- Must create categories first
- Must have user with proper permissions
- Must have valid locations for stock tests

### Post-test Cleanup
- Delete created test data
- Restore original state
- Clean up file uploads if any

### Test Data Isolation
- Use unique identifiers (timestamps)
- Prevent test data collision
- Document data dependencies
```

### Preconditions Template

```markdown
## Standard Preconditions

1. User logged in with [permission level]
2. Categories exist: [list]
3. Parts exist: [list]
4. Stock locations configured: [list]
5. API token available with scopes: [scopes]
6. Application in stable state (no ongoing migrations)
```

## Quality Checklist

Every test case must verify:

- ✅ Clear test ID and scenario name
- ✅ Specific preconditions documented
- ✅ Numbered, actionable test steps
- ✅ Explicit expected results
- ✅ Edge cases identified
- ✅ Cross-functional dependencies noted
- ✅ Proper selectors identified (data-testid preferred)
- ✅ Assertions are specific and verifiable
- ✅ Error scenarios included
- ✅ Business logic validated

## Example: Complete Test Case

### UI Test

```markdown
# Test Case: Part Creation with Category and Parameters

## Test ID
TC-UI-PART-006

## Type
UI - Cross-functional

## Priority
Critical

## Scenario Description
User creates a new part in Electronics category with parameters, then verifies it appears in category view with stock information

## Preconditions
- User logged in with Part Management permission
- "Electronics" category exists with "Voltage" and "Current" parameters
- "Component Bin" stock location exists

## Test Steps
1. Navigate to Parts section
   - Verify "Create New Part" button visible

2. Click "Create New Part"
   - Verify form loads
   - Verify "Electronics" category in dropdown

3. Fill part details
   - Name: "Test-Resistor-1K"
   - Category: "Electronics"
   - Description: "1K Ohm resistor"
   - Supplier: "Test Supplier"

4. Add parameters
   - Voltage: "5V"
   - Current: "2A"

5. Submit form
   - Click "Create Part"
   - Wait for success message: "Part created successfully"
   - Verify redirect to part detail page

6. Verify part details
   - Check URL contains part ID: /parts/{id}/
   - Verify parameters display: Voltage=5V, Current=2A
   - Verify category shows: Electronics

7. Add stock
   - Click "Add Stock"
   - Select location: "Component Bin"
   - Quantity: 100
   - Click "Add"

8. Verify in category view
   - Navigate to Electronics category
   - Search for "Test-Resistor-1K"
   - Verify part appears with:
     - Name in correct order
     - Quantity: 100
     - Category breadcrumb shows: Electronics

## Expected Results
- Part created with ID
- Parameters saved and displayed correctly
- Stock added successfully
- Part appears in category list with correct information
- All data persisted in database

## Edge Cases
- Part name with special characters: "R-1K_@#5V"
- Very long description (500+ characters)
- Duplicate part name in same category
- Parameters with Unicode characters

## Related Tests
- TC-UI-PART-002 (Part Edit)
- TC-UI-PART-003 (Part Delete)
- TC-API-PART-001 (API Create)
- TC-UI-STOCK-001 (Stock Management)

## Notes
- Use robust selectors with data-testid where possible
- Wait for table to update before assertions
- Verify both UI and API response for completeness
```

### API Test

```markdown
# Test Case: API - Create Part with Parameters

## Test ID
TC-API-PART-003

## Type
API - Create with Related Objects

## Priority
High

## Scenario Description
Create part via API with category and parameters, verify all fields populated correctly

## Preconditions
- Valid API token with permission to create parts
- Category ID 1 (Electronics) exists
- API version: v2

## Request Details

### Endpoint
```
POST /api/parts/
```

### Headers
```
Authorization: Token {valid_token}
Content-Type: application/json
```

### Request Body
```json
{
  "name": "API-Test-Part-001",
  "category": 1,
  "description": "Created via API",
  "supplier": "Test Supplier",
  "revision": "1.0"
}
```

## Test Steps
1. Prepare request with valid data
2. Send POST request to /api/parts/
3. Receive response
4. Parse JSON response
5. Verify all assertions below

## Expected Results

### Status Code
- 201 Created

### Response Headers
- Content-Type: application/json
- Location: /api/parts/{id}/

### Response Body
```json
{
  "id": "number (>0)",
  "name": "API-Test-Part-001",
  "category": 1,
  "description": "Created via API",
  "supplier": "Test Supplier",
  "revision": "1.0",
  "created": "ISO datetime",
  "updated": "ISO datetime",
  "active": true
}
```

## Data Integrity Checks
- GET /api/parts/{id}/ returns same data
- Part appears in parts list
- Part linked to category
- Timestamp in valid format
- No extraneous fields

## Negative Test Cases

### Case 1: Missing Required Field
```
Request: { "category": 1 } (missing name)
Expected: 400 Bad Request
Error: {"name": ["This field is required."]}
```

### Case 2: Invalid Category
```
Request: { "name": "Test", "category": 9999 }
Expected: 400 Bad Request
Error: {"category": ["Invalid pk \"9999\"..."]}
```

### Case 3: Duplicate Name in Category
```
Request: { "name": "API-Test-Part-001", "category": 1 }
Expected: 400 Bad Request
Error: {"name": ["Part with this name already exists"]}
```

## Boundary Tests
- Name length: 1 to 100 characters
- Description length: 0 to 2000 characters
- Revision: Optional, 0 to 50 characters

## Related Tests
- TC-API-PART-001 (List parts)
- TC-API-PART-004 (Update part)
- TC-API-PART-005 (Delete part)
- TC-API-CATEGORY-001 (Category validation)

## Notes
- All timestamps should be UTC ISO 8601 format
- ID should be auto-generated
- active default should be true
- Consider test data cleanup after execution
```

## Template Copy-Paste

Use these templates to create new test cases quickly:

### UI Test Template

```markdown
# Test Case: [Feature] - [Scenario]

## Test ID
TC-UI-[FEATURE]-[NUMBER]

## Type
UI - [Positive/Negative/Edge Case/Cross-functional]

## Priority
[Critical/High/Medium/Low]

## Scenario Description
[Description]

## Preconditions
- [Precondition]

## Test Steps
1. [Step]
2. [Step]

## Expected Results
- [Expected result]

## Edge Cases
- [Edge case]

## Related Tests
- [Related test]

## Notes
[Notes]
```

### API Test Template

```markdown
# Test Case: API - [Feature] - [Operation]

## Test ID
TC-API-[FEATURE]-[NUMBER]

## Type
API - [CRUD/Auth/Validation/Schema]

## Priority
[Critical/High/Medium/Low]

## Scenario Description
[Description]

## Preconditions
- [Precondition]

## Endpoint
```
[METHOD] [ENDPOINT]
```

## Request
```json
{ ... }
```

## Expected Results
- Status: [Code]
- Response: [Structure]

## Related Tests
- [Related test]

## Notes
[Notes]
```

---

**Last Updated**: April 14, 2026
**Format**: Markdown
**Output Location**: testcases/ui/ or testcases/api/
**Status**: Production Ready ✅
