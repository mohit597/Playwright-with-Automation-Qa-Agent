# InvenTree Parts API - Comprehensive Test Cases

**Version**: 1.0  
**API Base URL**: http://localhost:8000/api/  
**Schema Reference**: https://docs.inventree.org/en/stable/api/schema/part/

---

## 1. PART CRUD OPERATIONS

### TC-API-PART-CREATE-001: Create Part - Valid Minimal Data

**Test ID**: TC-API-PART-CREATE-001  
**Type**: API  
**Priority**: Critical  
**Category**: CRUD - Create  

**Scenario Description**:  
Create a new part with only required fields (name and category). Validate that the part is created successfully with correct ID and timestamp.

**Preconditions**:
- User has valid authentication token (Token or Basic Auth)
- At least one part category exists in the system (eg. category_id = 1)
- No part with the same name exists in the same category

**Test Data**:
```json
{
  "name": "Test Resistor 1K",
  "category": 1,
  "description": "1K ohm resistor"
}
```

**API Endpoint**: `POST /api/part/`

**Request Headers**:
```
Authorization: Token <valid_token>
Content-Type: application/json
```

**Test Steps**:
1. Send POST request with minimal valid data
   → Verify HTTP status 201 Created
   
2. Validate response contains created resource
   → Verify `pk` field present and > 0
   → Verify `name` = "Test Resistor 1K"
   → Verify `category` = 1
   
3. Verify timestamps are populated
   → Verify `creation_date` is ISO 8601 format
   → Verify `creation_user` contains user ID
   
4. Fetch the created part via GET
   → GET `/api/part/{pk}/`
   → Verify part exists and data persists

**Expected Results**:
- Status: 201 Created
- Response contains all required fields
- Part appears in list endpoint after creation
- Part can be retrieved by ID
- Creation timestamps set correctly

**Edge Cases**:
- Duplicate name in same category → Should reject with 400/409
- Category doesn't exist (invalid ID) → Should reject with 400
- Empty name → Should reject with 400
- Category field missing → Should reject with 400

**Related Tests**:
- TC-API-PART-CREATE-002: Create with all optional fields
- TC-API-PART-VALIDATION-001: Required field validation
- TC-API-PART-LIST-001: List and verify created part

---

### TC-API-PART-CREATE-002: Create Part - All Optional Fields

**Test ID**: TC-API-PART-CREATE-002  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Create a part with all optional fields to test comprehensive field handling.

**Test Data**:
```json
{
  "name": "Capacitor 100uF",
  "category": 1,
  "IPN": "CAP-100U-16V",
  "description": "Electrolytic capacitor 100µF 16V",
  "active": true,
  "component": true,
  "assembly": false,
  "purchaseable": true,
  "salable": false,
  "trackable": false,
  "testable": false,
  "virtual": false,
  "locked": false,
  "minimum_stock": 100,
  "keywords": "capacitor electrolytic",
  "link": "https://example.com/parts/cap-100u",
  "notes": "# Capacitor Notes\nUsed in power supply circuits"
}
```

**API Endpoint**: `POST /api/part/`

**Expected Results**:
- Status: 201 Created
- All optional fields populated correctly
- IPN stored and globally unique
- Keywords indexed for search
- Notes stored as markdown

**Edge Cases**:
- IPN duplicate check → Should fail if IPN already exists globally
- Active = false and used in BOM → May be rejected per business rules
- Notes with special characters → Should be preserved

---

### TC-API-PART-READ-001: Get Part By ID

**Test ID**: TC-API-PART-READ-001  
**Type**: API  
**Priority**: Critical  
**Category**: CRUD - Read  

**Scenario Description**:  
Retrieve a specific part by ID and validate all fields are returned correctly.

**Preconditions**:
- Part with ID 1 exists in database
- User is authenticated

**API Endpoint**: `GET /api/part/1/`

**Test Steps**:
1. Send GET request for existing part
   → Verify HTTP status 200 OK
   
2. Validate response structure
   → Verify all required fields present
   → Verify data types correct (pk=integer, name=string, etc.)
   
3. Test optional detail parameters
   → GET `/api/part/1/?category_detail=true`
   → Verify category_detail includes nested category object
   
4. Test with parameters=true
   → GET `/api/part/1/?parameters=true`
   → Verify parameters array populated with part parameters

**Expected Results**:
- Status: 200 OK
- Complete part object returned
- All fields present and correctly typed
- Detail parameters expand nested objects
- Read-only fields included (creation_date, creation_user, etc.)

**Edge Cases**:
- Non-existent part ID → Status 404 Not Found
- Invalid ID format (non-integer) → Status 400 Bad Request
- Negative ID → Status 404 Not Found

**Related Tests**:
- TC-API-PART-LIST-001: List parts (includes read)
- TC-API-PART-READ-002: Get non-existent part (404)

---

### TC-API-PART-READ-002: Get Non-existent Part  (404 Error)

**Test ID**: TC-API-PART-READ-002  
**Type**: API  
**Priority**: High  
**Category**: Error Handling  

**Scenario Description**:  
Request a part that does not exist and verify proper 404 response.

**API Endpoint**: `GET /api/part/99999/`

**Expected Results**:
- Status: 404 Not Found
- Response contains error detail message
- No data returned

**Response Structure**:
```json
{
  "detail": "Not found."
}
```

---

### TC-API-PART-UPDATE-001: Update Part via PATCH (Partial Update)

**Test ID**: TC-API-PART-UPDATE-001  
**Type**: API  
**Priority**: High  
**Category**: CRUD - Update  

**Scenario Description**:  
Update specific fields of a part using PATCH (partial update). Only specified fields should be updated.

**Preconditions**:
- Part with ID 1 exists
- User is authenticated

**Test Data**:
```json
{
  "description": "Updated description",
  "minimum_stock": 200,
  "active": false
}
```

**API Endpoint**: `PATCH /api/part/1/`

**Test Steps**:
1. Send PATCH request with partial data
   → Verify HTTP status 200 OK
   
2. Validate only specified fields changed
   → Verify description updated
   → Verify minimum_stock updated to 200
   → Verify active set to false
   
3. Verify other fields unchanged
   → name should remain same
   → category should remain same
   → IPN should remain same

**Expected Results**:
- Status: 200 OK
- Only specified fields updated
- Other fields remain unchanged
- Updated timestamps reflect change (updated field if present)

**Edge Cases**:
- Update read-only field (pk, creation_date) → Should be ignored
- Update category to invalid value → Should reject with 400
- Update with missing required fields → Should succeed (only updates provided fields)

---

### TC-API-PART-UPDATE-002: Update Part via PUT (Full Replacement)

**Test ID**: TC-API-PART-UPDATE-002  
**Type**: API  
**Priority**: High  
**Category**: CRUD - Update  

**Scenario Description**:  
Update a part using PUT (full replacement). All required fields must be provided.

**Preconditions**:
- Part with known data exists
- User is authenticated

**Test Data** (full part object):
```json
{
  "name": "Updated Resistor",
  "category": 1,
  "description": "Updated via PUT",
  "IPN": "RES-UPD-001",
  "active": true,
  "component": true,
  "assembly": false,
  "purchaseable": true,
  "minimum_stock": 50
}
```

**API Endpoint**: `PUT /api/part/1/`

**Expected Results**:
- Status: 200 OK
- All provided fields updated
- Required fields must be present (name, category)

**Edge Cases**:
- Missing required field (name or category) → 400 Bad Request
- All fields provided → Full update succeeds

---

### TC-API-PART-DELETE-001: Delete Part - Success

**Test ID**: TC-API-PART-DELETE-001  
**Type**: API  
**Priority**: High  
**Category**: CRUD - Delete  

**Scenario Description**:  
Delete a part that has no relationships and verify deletion.

**Preconditions**:
- Part with ID exists
- Part has no active stock items
- Part is not used in any BOM
- User is authenticated

**API Endpoint**: `DELETE /api/part/{id}/`

**Test Steps**:
1. Send DELETE request
   → Verify HTTP status 204 No Content
   
2. Verify part is deleted
   → Send GET request for same ID
   → Verify status 404 Not Found

**Expected Results**:
- Status: 204 No Content
- No response body
- Part cannot be retrieved after deletion
- Part removed from list endpoint

**Related Tests**:
- TC-API-PART-DELETE-002: Cannot delete part with stock (409 Conflict)

---

### TC-API-PART-DELETE-002: Delete Part - With Relationships (409 Conflict)

**Test ID**: TC-API-PART-DELETE-002  
**Type**: API  
**Priority**: High  
**Category**: Business Logic  

**Scenario Description**:  
Attempt to delete a part that has relationships (stock items, BOM references) and verify conflict response.

**Preconditions**:
- Part with active stock exists
- User authenticated

**API Endpoint**: `DELETE /api/part/{id_with_stock}/`

**Expected Results**:
- Status: 409 Conflict (or 400 Bad Request)
- Part NOT deleted
- Error message explains reason (e.g., "Cannot delete part with active stock")
- Part still retrievable via GET

**Response** (example):
```json
{
  "detail": "Cannot delete part with active stock items"
}
```

---

## 2. PART FILTERING & SEARCH

### TC-API-PART-LIST-001: List All Parts - Basic Pagination

**Test ID**: TC-API-PART-LIST-001  
**Type**: API  
**Priority**: High  
**Category**: Filtering & Pagination  

**Scenario Description**:  
List all parts with basic pagination parameters (limit, offset).

**API Endpoint**: `GET /api/part/?limit=10&offset=0`

**Test Steps**:
1. Request first page (limit=10, offset=0)
   → Verify HTTP status 200 OK
   
2. Validate response structure
   → Verify count field (total items)
   → Verify next/previous links
   → Verify results array with exactly 10 items (or fewer if fewer exist)
   
3. Request second page (offset=10)
   → Verify results are different from first page
   → Verify next/previous links updated

**Expected Results**:
```json
{
  "count": 150,
  "next": "http://api.example.com/api/part/?limit=10&offset=10",
  "previous": null,
  "results": [
    { part objects... }
  ]
}
```

- Status: 200 OK
- Correct pagination structure
- Correct number of results
- Navigation links valid

**Edge Cases**:
- offset > count → Empty results array, valid response
- limit = 0 → May be invalid or return default limit
- limit > 1000 → May be capped at max limit
- Very large offset → Should still work, return empty

---

### TC-API-PART-LIST-002: Filter by Category

**Test ID**: TC-API-PART-LIST-002  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
List only parts belonging to a specific category.

**API Endpoint**: `GET /api/part/?category=1&limit=20`

**Test Steps**:
1. Request parts filtered by category=1
   → Verify all returned parts have category=1
   
2. Request with non-existent category
   → Verify empty results (count=0)
   
3. Test category with cascade
   → GET `/api/part/?category=1&cascade=true`
   → Verify includes parts from sub-categories

**Expected Results**:
- Only parts with matching category returned
- All results have category field matching filter
- Cascade parameter includes subcategories

---

### TC-API-PART-LIST-003: Filter by Multiple Attributes

**Test ID**: TC-API-PART-LIST-003  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
List parts using multiple filter parameters combined.

**API Endpoint**:  
`GET /api/part/?category=1&active=true&component=true&purchaseable=true`

**Test Steps**:
1. Request with multiple filters
   → Verify all conditions applied (AND logic)
   
2. Validate each returned part matches all criteria
   → category=1
   → active=true
   → component=true
   → purchaseable=true

**Expected Results**:
- All results satisfy ALL filter conditions
- Filters work correctly in combination
- Correct count returned

**Edge Cases**:
- Filters with conflicting logic → Correct (AND) logic applied
- Invalid filter value (e.g., active=maybe) → 400 Bad Request or ignored

---

### TC-API-PART-SEARCH-001: Search by Part Name

**Test ID**: TC-API-PART-SEARCH-001  
**Type**: API  
**Priority**: High  
**Category**: Search  

**Scenario Description**:  
Search for parts by name using the search parameter.

**API Endpoint**: `GET /api/part/?search=Resistor`

**Test Steps**:
1. Search for common term
   → Verify results contain term in name
   
2. Case-insensitive search
   → GET `/api/part/?search=resistor` (lowercase)
   → Verify same results as uppercase

3. Partial name match
   → Search for "Resist"
   → Verify matches "Resistor", "Resistance", etc.

**Expected Results**:
- Parts with matching name returned
- Search is case-insensitive
- Partial matches work

**Searched Fields** (per schema):  
IPN, category name, description, keywords, manufacturer parts MPN, name, revision, supplier parts SKU, tags

---

### TC-API-PART-SEARCH-002: Search by IPN (Internal Part Number)

**Test ID**: TC-API-PART-SEARCH-002  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Search for parts by exact or regex IPN.

**API Endpoint**:
- Exact: `GET /api/part/?IPN=RES-1K-0805`
- Regex: `GET /api/part/?IPN_regex=RES-.*-0805`

**Expected Results**:
- Exact IPN match returns specific part
- Regex returns all matching IPNs
- Empty results if no match

---

### TC-API-PART-SEARCH-003: Search by Keywords

**Test ID**: TC-API-PART-SEARCH-003  
**Type**: API  
**Priority**: Medium  

**Scenario Description**:  
Search using tags and keywords.

**Test Data**: Create parts with keywords like "passive, resistor, smt"

**API Endpoint**: `GET /api/part/?tags_name=resistor`

**Expected Results**:
- Parts with matching tags returned
- Tag-based filtering works

---

## 3. FIELD-LEVEL VALIDATION

### TC-API-PART-VALIDATION-001: Required Fields Missing

**Test ID**: TC-API-PART-VALIDATION-001  
**Type**: API  
**Priority**: High  
**Category**: Validation  

**Scenario Description**:  
Verify required fields are enforced.

**API Endpoint**: `POST /api/part/`

**Test Cases**:

**Case 1: Missing 'name'**
```json
{
  "category": 1,
  "description": "Missing name field"
}
```

**Expected**: 400 Bad Request
```json
{
  "name": ["This field is required."]
}
```

**Case 2: Missing 'category'**
```json
{
  "name": "Part without category",
  "description": "Missing category"
}
```

**Expected**: 400 Bad Request
```json
{
  "category": ["This field is required."]
}
```

**Case 3: Both missing**
```json
{
  "description": "Missing both required fields"
}
```

**Expected**: 400 Bad Request with both field errors

---

### TC-API-PART-VALIDATION-002: String Length Validation

**Test ID**: TC-API-PART-VALIDATION-002  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Test field length constraints.

**Test Cases**:

**Case 1: Very long name (> 255 chars)**
```json
{
  "name": "A" * 500,
  "category": 1
}
```

**Expected**: 400 Bad Request with length error

**Case 2: Maximum allowed length (255 chars)**
```json
{
  "name": "A" * 255,
  "category": 1
}
```

**Expected**: 201 Created (should accept)

**Case 3: IPN exceeding max length**
```json
{
  "name": "Part",
  "category": 1,
  "IPN": "X" * 256
}
```

**Expected**: 400 Bad Request if IPN has max length < 256

---

### TC-API-PART-VALIDATION-003: Unique Constraints

**Test ID**: TC-API-PART-VALIDATION-003  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Verify unique constraints are enforced.

**Preconditions**:
- Part with name="Resistor 1K" in category 1 exists
- Part with IPN="RES-1K" exists globally

**Test Cases**:

**Case 1: Duplicate name in same category**
```json
{
  "name": "Resistor 1K",
  "category": 1
}
```

**Expected**: 400 or 409 error

**Case 2: Same name, different category (should succeed)**
```json
{
  "name": "Resistor 1K",
  "category": 2
}
```

**Expected**: 201 Created (different category allowed)

**Case 3: Duplicate IPN globally**
```json
{
  "name": "New Part",
  "category": 1,
  "IPN": "RES-1K"
}
```

**Expected**: 400 or 409 error ("IPN must be unique")

---

### TC-API-PART-VALIDATION-004: Invalid Foreign Keys

**Test ID**: TC-API-PART-VALIDATION-004  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Test validation of foreign key relationships.

**Test Cases**:

**Case 1: Invalid category ID**
```json
{
  "name": "Part",
  "category": 99999
}
```

**Expected**: 400 Bad Request
```json
{
  "category": ["Invalid pk \"99999\" - object does not exist."]
}
```

**Case 2: Invalid default_location ID**
```json
{
  "name": "Part",
  "category": 1,
  "default_location": 99999
}
```

**Expected**: 400 Bad Request

**Case 3: Null/empty category**
```json
{
  "name": "Part",
  "category": null
}
```

**Expected**: 400 Bad Request (required field)

---

### TC-API-PART-VALIDATION-005: Invalid Data Types

**Test ID**: TC-API-PART-VALIDATION-005  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Test data type validation.

**Test Cases**:

**Case 1: String for integer field**
```json
{
  "name": "Part",
  "category": "not-an-integer"
}
```

**Expected**: 400 Bad Request

**Case 2: String for boolean field**
```json
{
  "name": "Part",
  "category": 1,
  "active": "yes"
}
```

**Expected**: 400 Bad Request (or may be coerced to true)

**Case 3: Negative minimum_stock**
```json
{
  "name": "Part",
  "category": 1,
  "minimum_stock": -100
}
```

**Expected**: May reject or accept (depends on schema)

---

### TC-API-PART-VALIDATION-006: Nullable vs Non-nullable Fields

**Test ID**: TC-API-PART-VALIDATION-006  
**Type**: API  
**Priority**: Medium  

**Scenario Description**:  
Test which fields can be null.

**Test Cases**:

**Field**: description (should be nullable)
```json
{
  "name": "Part",
  "category": 1,
  "description": null
}
```
**Expected**: 201 Created (nullable field)

**Field**: category (should NOT be nullable)
```json
{
  "name": "Part",
  "category": null
}
```
**Expected**: 400 Bad Request

**Field**: IPN (nullable)
```json
{
  "name": "Part",
  "category": 1,
  "IPN": null
}
```
**Expected**: 201 Created

---

## 4. RELATIONAL INTEGRITY

### TC-API-PART-RELATION-001: Category Assignment Cascading

**Test ID**: TC-API-PART-RELATION-001  
**Type**: API  
**Priority**: High  
**Category**: Relational Integrity  

**Scenario Description**:  
Verify that part category assignments and category parameters cascade correctly.

**Test Steps**:
1. Create category with parameters:
   - Category "Electronics" with parameters "Voltage", "Current"
   
2. Create part in this category
   - Part should inherit category parameters
   
3. GET part with `?parameters=true`
   - Verify category parameters appear in response

**Expected Results**:
- Category-level parameters inherited by part
- Part shows parameter templates from category

---

### TC-API-PART-RELATION-002: Default Location Linkage

**Test ID**: TC-API-PART-RELATION-002  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Verify default location assignment works correctly.

**Test Steps**:
1. Create part with default_location set
   
2. Retrieve part with `?location_detail=true`
   - Verify location_detail field populated
   
3. Update default_location to different location
   - Verify change persists

**Expected Results**:
- Default location properly assigned
- Location detail populated when requested
- Updates work correctly

---

### TC-API-PART-RELATION-003: Part Variants and Revisions

**Test ID**: TC-API-PART-RELATION-003  
**Type**: API  
**Priority**: Medium  

**Scenario Description**:  
Test part variant relationships.

**Test Steps**:
1. Create base part (variant_of = null)
   
2. Create variant part (variant_of = base_part_id)
   
3. List parts filtered by variant_of:
   - GET `/api/part/?variant_of=1`
   - Verify only variant parts returned

**Expected Results**:
- Variant relationships created correctly
- Filtering by variant_of works
- Base part and variants linked properly

---

## 5. EDGE CASES & BOUNDARY CONDITIONS

### TC-API-PART-EDGE-001: Very Large Part Names

**Test ID**: TC-API-PART-EDGE-001  
**Type**: API  
**Priority**: Low  
**Category**: Edge Cases  

**Test Data**:
- Name with 255 characters (max should allow)
- Name with 256 characters (should fail)
- Unicode characters in name (should work)

**Expected Results**:
- Max length accepted
- Beyond max rejected with clear error
- Unicode handled correctly

---

### TC-API-PART-EDGE-002: Special Characters in Fields

**Test ID**: TC-API-PART-EDGE-002  
**Type**: API  
**Priority**: Low  

**Test Cases**:

**Case1: ASCII special chars**: `@#$%^&*()`
```json
{
  "name": "Part-@#$%",
  "category": 1
}
```

**Case 2: Unicode/Emoji**
```json
{
  "name": "Part ØØ ™ 🔧",
  "category": 1
}
```

**Case 3: SQL injection attempt in name**
```json
{
  "name": "'; DROP TABLE parts; --",
  "category": 1
}
```

**Expected Results**:
- All special characters safely stored and retrieved
- SQL injection attempts treated as literal text (no execution)
- Unicode handled without errors

---

### TC-API-PART-EDGE-003: Concurrent Updates

**Test ID**: TC-API-PART-EDGE-003  
**Type**: API  
**Priority**: Medium  

**Scenario Description**:  
Test behavior when same part updated concurrently.

**Test Steps**:
1. Start two concurrent PATCH requests to same part
   - Request 1: Update description
   - Request 2: Update minimum_stock
   
2. Both should succeed (depends on optimistic locking)

**Expected Results**:
- Both updates persist
- Last write wins or conflict detected (depending on implementation)

---

## 6. AUTHENTICATION & AUTHORIZATION

### TC-API-PART-AUTH-001: Missing Authentication

**Test ID**: TC-API-PART-AUTH-001  
**Type**: API  
**Priority**: High  
**Category**: Authentication  

**Scenario Description**:  
Request without authentication should return 401.

**API Endpoint**: `GET /api/part/`

**No Headers**: (no Authorization header)

**Expected Results**:
- Status: 401 Unauthorized
- Response: `{"detail": "Authentication credentials were not provided."}`

---

### TC-API-PART-AUTH-002: Invalid Token

**Test ID**: TC-API-PART-AUTH-002  
**Type**: API  
**Priority**: High  

**Request Header**:
```
Authorization: Token invalid_token_12345
```

**Expected Results**:
- Status: 401 Unauthorized
- Response: `{"detail": "Invalid token."}`

---

### TC-API-PART-AUTH-003: Expired Token

**Test ID**: TC-API-PART-AUTH-003  
**Type**: API  
**Priority**: High  

**Preconditions**:
- Have expired token

**Request Header**:
```
Authorization: Token <expired_token>
```

**Expected Results**:
- Status: 401 Unauthorized
- Response: `{"detail": "Token has expired" or similar}`

---

### TC-API-PART-AUTH-004: Insufficient Permissions (403 Forbidden)

**Test ID**: TC-API-PART-AUTH-004  
**Type**: API  
**Priority**: High  
**Category**: Authorization  

**Scenario Description**:  
User without part creation permission attempts to create part.

**Preconditions**:
- Use token of user without "add_part" permission
- User authenticated but lacking permissions

**API Endpoint**: `POST /api/part/`

**Request Body**:
```json
{
  "name": "Unauthorized Part",
  "category": 1
}
```

**Expected Results**:
- Status: 403 Forbidden
- Response: `{"detail": "You do not have permission to perform this action."}`

---

## 7. PART CATEGORIES - CRUD

### TC-API-CATEGORY-CREATE-001: Create Category

**Test ID**: TC-API-CATEGORY-CREATE-001  
**Type**: API  
**Priority**: High  
**Category**: Category CRUD  

**Test Data**:
```json
{
  "name": "Power Supplies",
  "description": "Category for power supply components",
  "parent": null
}
```

**API Endpoint**: `POST /api/part/category/`

**Expected Results**:
- Status: 201 Created
- Category created with ID
- Can be assigned as parent to other categories

---

### TC-API-CATEGORY-HIERARCHY-001: Category Hierarchy

**Test ID**: TC-API-CATEGORY-HIERARCHY-001  
**Type**: API  
**Priority**: High  
**Category**: Category CRUD  

**Scenario Description**:  
Create category hierarchy (parent-child relationships).

**Test Steps**:
1. Create parent category "Electronics"
   - GET response: parent_category_id = null
   
2. Create child category "Resistors" with parent = Electronics_ID
   - GET response: parent = Electronics_ID
   
3. List with cascade parameter
   - GET `/api/part/category/?cascade=true&parent=Electronics_ID`
   - Verify child categories included

**Expected Results**:
- Parent-child hierarchy created
- Cascade parameter includes subcategories
- Path correctly reflects hierarchy

---

### TC-API-CATEGORY-DELETE-001: Delete Empty Category

**Test ID**: TC-API-CATEGORY-DELETE-001  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Delete a category with no parts.

**Preconditions**:
- Category "TestCategory" exists with no parts

**API Endpoint**: `DELETE /api/part/category/{id}/`

**Expected Results**:
- Status: 204 No Content
- Category deleted

---

### TC-API-CATEGORY-DELETE-002: Cannot Delete Category With Parts

**Test ID**: TC-API-CATEGORY-DELETE-002  
**Type**: API  
**Priority**: High  

**Scenario Description**:  
Attempt to delete category that contains parts.

**Preconditions**:
- Category has at least one part assigned

**API Endpoint**: `DELETE /api/part/category/{id_with_parts}/`

**Expected Results**:
- Status: 409 Conflict (or 400 Poor Request)
- Error: "Cannot delete category that contains parts"
- Category NOT deleted

---

## 8. PAGINATION & PERFORMANCE

### TC-API-PART-PAGINATION-001: Large Limit Request

**Test ID**: TC-API-PART-PAGINATION-001  
**Type**: API  
**Priority**: Low  
**Category**: Performance  

**Scenario Description**:  
Test pagination with very large limit to ensure server protection.

**API Endpoint**: `GET /api/part/?limit=100000`

**Expected Results**:
- Limit may be capped at max (e.g., 1000)
- Response includes actual count returned
- No timeout or crash

---

### TC-API-PART-PAGINATION-002: Offset Beyond Count

**Test ID**: TC-API-PART-PAGINATION-002  
**Type**: API  
**Priority**: Low  

**Scenario Description**:  
Request offset beyond total count.

**Preconditions**:
- System has 50 total parts
- Database

**API Endpoint**: `GET /api/part/?offset=10000`

**Expected Results**:
- Status: 200 OK
- Results: [] (empty array)
- Count: 50 (total, unchanged)
- Previous link valid
- Next: null

---

## Summary

This test case specification covers:

✅ **CRUD Operations**: Create (POST), Read (GET), Update (PATCH/PUT), Delete (DELETE)  
✅ **Filtering**: By category, active status, part type (component/assembly)  
✅ **Pagination**: limit, offset, navigation links  
✅ **Search**: By name, IPN, keywords, tags  
✅ **Validation**: Required fields, length, uniqueness, data types, foreign keys  
✅ **Relational Integrity**: Category assignment, parameters, location linkage  
✅ **Edge Cases**: Large values, special characters, Unicode, SQL injection attempts  
✅ **Authentication**: Missing auth, invalid tokens, expired tokens  
✅ **Authorization**: Permission denials (403 Forbidden)  
✅ **Category Management**: CRUD for part categories, hierarchy, deletion constraints  
✅ **Performance**: Large limits, offset bounds, pagination behavior  

