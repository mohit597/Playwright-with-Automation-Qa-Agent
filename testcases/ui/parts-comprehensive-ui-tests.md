# InvenTree Part Management - Comprehensive UI Test Cases

**Test Suite Version:** 1.0  
**Target Application:** InvenTree Inventory Management System  
**Test Environment:** https://demo.inventree.org/  
**Last Updated:** April 2026  

---

## Table of Contents

1. [Part Creation & Management](#part-creation--management)
2. [Part Detail Views & Tabs](#part-detail-views--tabs)
3. [Part Categories & Filtering](#part-categories--filtering)
4. [Part Attributes & Configuration](#part-attributes--configuration)
5. [Part Revisions](#part-revisions)
6. [Negative & Boundary Scenarios](#negative--boundary-scenarios)
7. [Test Data Reference](#test-data-reference)

---

## PART CREATION & MANAGEMENT

### Part 1: Basic Part Creation - Manual Entry

#### TC-PART-CREATE-001: Create Part with Minimal Fields

**Test ID:** TC-PART-CREATE-001  
**Type:** UI  
**Priority:** Critical  
**Category:** Part Creation - Manual Entry

**Scenario Description:**
User creates a new part with only the required fields (Name, Part Category) in the Part Creation form.

**Preconditions:**
- User is logged in with Part creation permission
- User is on the Parts list page
- At least one Part Category exists in the system

**Test Steps:**
1. Navigate to Parts page (Parts menu or sidebar)
2. Click "Add Parts" dropdown menu
3. Select "Create Part" option
4. Observe the part creation form is displayed
5. Enter Part Name: "Test Component Basic"
6. Select Part Category from dropdown: "Resistors" (or any existing category)
7. Leave other optional fields empty
8. Click "Submit" button
9. Wait for form processing confirmation

**Expected Results:**
- Part creation form successfully validates
- Part is created and user is redirected to newly created Part detail page
- Part Name "Test Component Basic" is displayed on detail page
- Part Category shows "Resistors"
- Part status defaults to "Active"
- Created timestamp is displayed
- Internal Part Number (IPN) field is empty (optional)
- Part appears in Part list with correct category

**Edge Cases:**
- Part with special characters in name (e.g., "Resistor-1K/±1%")
- Very long part names (>255 characters)
- Part name with leading/trailing spaces

**Related Tests:**
TC-PART-CREATE-002, TC-PART-CREATE-003, TC-PART-CREATE-NEGATIVE-001

---

#### TC-PART-CREATE-002: Create Part with Full Details

**Test ID:** TC-PART-CREATE-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Creation - Manual Entry

**Scenario Description:**
User creates a part with all available fields populated in the creation form.

**Preconditions:**
- User is logged in with Part creation permission
- User is on Parts creation form
- Part Category exists

**Test Steps:**
1. Access Part creation form (as per TC-PART-CREATE-001)
2. Enter Part Name: "Arduino Uno R3 Clone"
3. Enter Internal Part Number (IPN): "ARD-UNO-001"
4. Enter Description: "Compatible Arduino microcontroller board with ATmega328P"
5. Select Category: "Development Boards"
6. Enter Keywords: "Arduino, Microcontroller, ATmega, Development"
7. Configure Units of Measure: Select "pcs" (pieces)
8. Enter External Link: "https://www.arduino.cc/en/Main/ArduinoBoardUno"
9. Leave Revision field empty (optional)
10. Configure Part Attributes:
    - Check "Active" (should be checked by default)
    - Leave "Virtual" unchecked
    - Leave "Template" unchecked
    - Leave "Assembly" unchecked
    - Leave "Component" unchecked
11. Click "Submit"

**Expected Results:**
- Form validates successfully
- Part is created with all entered details
- Part detail page shows:
  - Name: "Arduino Uno R3 Clone"
  - IPN: "ARD-UNO-001"
  - Description: Full description text
  - Keywords: All keywords displayed
  - Units: "pcs"
  - External Link: Clickable link
  - Active status: Green indicator
  - Creation date and user displayed

**Edge Cases:**
- IPN with special characters or spaces
- Very long external URLs
- Keywords with special formatting

**Related Tests:**
TC-PART-CREATE-001, TC-PART-ATTRIBUTES-001

---

#### TC-PART-CREATE-003: Create Part with Initial Stock

**Test ID:** TC-PART-CREATE-003  
**Type:** UI  
**Priority:** High  
**Category:** Part Creation - Initial Stock

**Scenario Description:**
User creates a part and immediately allocates initial stock in the creation form.

**Preconditions:**
- User has Part creation permission
- "Create Initial Stock" setting is enabled in system settings
- User is on Part creation form
- Stock locations exist in system

**Test Steps:**
1. Navigate to Part creation form
2. Enter Part Name: "C0603 100nF Capacitor"
3. Select Category: "Passive Components > Capacitors"
4. Scroll down to "Initial Stock" section
5. Check "Create Initial Stock" checkbox
6. Select Stock Location: "Warehouse > Shelf A > Bin 1"
7. Enter Stock Quantity: "1000"
8. Verify quantity unit shows "pcs"
9. Click "Submit"

**Expected Results:**
- Part is created successfully
- Stock location is created with:
  - Quantity: 1000 pcs
  - Location: "Warehouse > Shelf A > Bin 1"
- User redirected to Part detail page
- Stock tab shows created stock item with correct quantity

**Edge Cases:**
- Creating stock for part with non-standard units
- Very large quantities (>999999)
- Zero quantity

**Related Tests:**
TC-PART-CREATE-001, TC-STOCK-001

---

#### TC-PART-CREATE-004: Create Part with Supplier Information

**Test ID:** TC-PART-CREATE-004  
**Type:** UI  
**Priority:** High  
**Category:** Part Creation - Supplier Integration

**Scenario Description:**
User creates a purchaseable part and adds initial supplier/manufacturer information.

**Preconditions:**
- User has Part creation permission
- "Add Supplier Data" option is available in system
- Suppliers and Manufacturers exist in system
- User is on Part creation form

**Test Steps:**
1. Navigate to Part creation form
2. Enter Part Name: "FTDI FT232RL USB UART"
3. Select Category: "Semiconductors > Interface"
4. Configure Part Attributes:
   - Check "Purchaseable" checkbox
   - Uncheck other attributes
5. Scroll to "Supplier Options" section
6. Check "Add Supplier Data" checkbox
7. Enter Supplier Part Number: "FT232RL-REEL"
8. Select Supplier: "FTDI Direct" or similar
9. Enter Manufacturer Part Number: "FT232RL"
10. Select Manufacturer: "FTDI Chip"
11. Enter Manufacturer Part SKU: "FT232RL"
12. Click "Submit"

**Expected Results:**
- Part created with Purchaseable attribute enabled
- Suppliers tab is visible on Part detail page
- Supplier information shows:
  - Supplier: "FTDI Direct"
  - Supplier Part Number: "FT232RL-REEL"
  - Manufacturer: "FTDI Chip"
  - Manufacturer Part Number: "FT232RL"

**Edge Cases:**
- Creating part as Purchaseable without supplier initially
- Multiple suppliers for same part (requires variant test)

**Related Tests:**
TC-PART-ATTRIBUTES-PURCHASABLE, TC-PART-DETAIL-SUPPLIERS

---

### Part 2: Part Import

#### TC-PART-IMPORT-001: Import Parts from CSV File

**Test ID:** TC-PART-IMPORT-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Import

**Scenario Description:**
User imports multiple parts from a CSV file using the Import wizard.

**Preconditions:**
- User has Staff or Admin role (import permission required)
- Part import feature is enabled in settings
- CSV file with valid part data exists
- Sample CSV structure:
  ```
  Name,Category,IPN,Description,Active
  "Resistor 1K 1/4W","Passive > Resistors","RES-1K-001","1K Ohm 1/4W Resistor",TRUE
  "Capacitor 100nF","Passive > Capacitors","CAP-100N-001","100nF Ceramic Capacitor",TRUE
  "LED Blue 5mm","Optoelectronics > LEDs","LED-BLUE-5MM-001","Blue 5mm LED",TRUE
  ```

**Test Steps:**
1. Navigate to Parts page
2. Click "Add Parts" dropdown menu
3. Select "Import from File"
4. Observe Import Wizard dialog opens
5. Step 1 - File Selection:
   - Click file upload area or "Choose File" button
   - Select CSV file from filesystem
   - Click "Next" or "Continue"
6. Step 2 - Column Mapping:
   - System auto-detects columns from CSV
   - Verify column headers are correctly mapped:
     - Column A → Name
     - Column B → Category
     - Column C → IPN
     - Column D → Description
     - Column E → Active
   - Adjust mappings if needed by clicking column selectors
   - Click "Next"
7. Step 3 - Category Selection:
   - Select target category for import (if not specified per row)
   - Or verify category mapping is correct row-by-row
   - View preview of first 5 rows
   - Click "Next"
8. Step 4 - Review/Confirm:
   - Verify part list summary shows 3 parts to be imported
   - Check for any validation warnings or errors
   - Review part names and categories
   - Click "Submit" or "Import" button
9. Wait for import processing

**Expected Results:**
- Import wizard successfully processes CSV data
- 3 parts are created in system:
  - "Resistor 1K 1/4W" in "Passive > Resistors" category
  - "Capacitor 100nF" in "Passive > Capacitors" category
  - "LED Blue 5mm" in "Optoelectronics > LEDs" category
- All parts show as Active
- IPN fields correctly populated
- Descriptions imported correctly
- User receives confirmation message
- Parts appear in Part list and category views

**Edge Cases:**
- CSV with missing required columns
- CSV with invalid category references
- CSV with duplicate IPN values
- CSV with special characters in part names

**Related Tests:**
TC-PART-CREATE-001, TC-PART-IMPORT-002

---

#### TC-PART-IMPORT-002: Import Parts with Mixed Valid/Invalid Data

**Test ID:** TC-PART-IMPORT-002  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Import - Error Handling

**Scenario Description:**
User imports a CSV containing both valid and invalid part data to test validation and error handling.

**Preconditions:**
- User on Part import dialog
- CSV file with mixed valid/invalid data:
  ```
  Name,Category,IPN
  "Valid Part 1","Resistors","RES-001"
  "","Capacitors","CAP-001"
  "Invalid Part 2","NonExistentCategory","INV-002"
  "Valid Part 3","LEDs","LED-001"
  ```

**Test Steps:**
1. Follow Part import process (TC-PART-IMPORT-001 steps 1-5)
2. Upload CSV file with mixed data
3. Proceed through mapping and category selection
4. On Review step, examine validation results
5. Look for error/warning indicators on invalid rows
6. Click "Submit" to attempt import

**Expected Results:**
- System highlights invalid rows in red:
  - Row 2: Missing required "Name" field
  - Row 3: Category "NonExistentCategory" does not exist
- Valid rows (1 and 3) are ready for import
- User has options:
  - Skip invalid rows and import valid ones
  - Cancel and fix CSV
  - Or system rejects entire import
- After proceeding: Only valid parts are imported
- Import summary shows:
  - 2 parts imported successfully
  - 2 parts failed (with reasons)

**Edge Cases:**
- All parts invalid → Import fails or results in zero imports
- All parts valid → Normal successful import

**Related Tests:**
TC-PART-IMPORT-001, TC-PART-IMPORT-NEGATIVE-001

---

#### TC-PART-IMPORT-003: Import from Supplier (Plugin-Based)

**Test ID:** TC-PART-IMPORT-003  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Import - External Supplier

**Scenario Description:**
User imports part data from external supplier using supplier plugin integration.

**Preconditions:**
- Supplier mixin plugin is installed and enabled
- Supplier company is configured in settings
- User is in Part Category view
- Part category is selected

**Test Steps:**
1. Navigate to Part Category detail page
2. Look for "Import Part" button above parts table
3. Click "Import Part" button
4. Supplier selection dialog appears
5. Select Supplier/Source: "DigiKey", "Mouser", or configured supplier
6. Search for part: "ATmega328P" (example)
7. Select part from supplier results
8. Review imported data:
   - Part Name: Supplier-provided name
   - IPN: Supplier IPN
   - Description: Supplier description
   - Category: Already set to selected category
9. Click "Confirm" or "Import"

**Expected Results:**
- Part is imported from supplier
- Data is populated from supplier source
- Part appears in category immediately
- Supplier part information is linked
- If category supports additional fields, they are filled from supplier data

**Edge Cases:**
- Supplier not configured
- Part not found in supplier database
- Multiple matching parts - user must select

**Related Tests:**
TC-PART-CREATE-004

---

## PART DETAIL VIEWS & TABS

### Part 3: Part Detail Page - Overview

#### TC-PART-DETAIL-001: View Part Overview/Details Tab

**Test ID:** TC-PART-DETAIL-001  
**Type:** UI  
**Priority:** Critical  
**Category:** Part Detail Views

**Scenario Description:**
User views the Part overview/details section of a created part.

**Preconditions:**
- At least one part exists in system
- User is logged in and has read permission for parts
- Part has: Name, IPN, Description, Category, Keywords, External Link

**Test Steps:**
1. Navigate to Parts page
2. Click on any part name to open Part detail page
3. Observe breadcrumb navigation showing category hierarchy
4. Click "Show Part Details" toggle to expand details panel
5. Review displayed information:
   - Part Name
   - Internal Part Number (IPN)
   - Description
   - Keywords
   - Category (clickable breadcrumb)
   - Created by (User name and date)
   - Revision field (if applicable)
   - Units of Measure
   - External Link
6. Verify all fields display correctly
7. If External Link exists, verify it's clickable (open in new tab)

**Expected Results:**
- Details panel expands/collapses with toggle
- All part information is clearly displayed
- Category breadcrumb is clickable and navigates to category
- External link opens in new tab
- Creation metadata (user, date) is visible
- Date formatting is consistent
- No information is truncated or hidden

**Edge Cases:**
- Part with very long description
- Part with no external link (field blank)
- Part with special characters in IPN

**Related Tests:**
TC-PART-CREATE-002, TC-PART-CATEGORIES-001

---

#### TC-PART-DETAIL-002: View Part Images and Upload Image

**Test ID:** TC-PART-DETAIL-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Images

**Scenario Description:**
User views part image and uploads a new part image.

**Preconditions:**
- Part exists without image (or with default image)
- Image files available (JPG, PNG formats)
- User has part edit permission
- User is on Part detail page

**Test Steps:**
1. On Part detail page, locate Part image section (typically at top)
2. Current: Either shows default/no-image placeholder or existing image
3. Hover cursor over image area to reveal image options
4. Verify tooltip/menu appears with options:
   - "Upload new image"
   - "Select from existing images"
   - "Delete image" (if image exists)
5. Click "Upload new image"
6. File picker dialog opens
7. Select image file: "arduino_uno_sample.jpg" (~500KB)
8. Click "Open" or "Select"
9. Image upload begins (progress indicator if applicable)
10. Wait for upload to complete

**Expected Results:**
- File picker successfully opens
- Image file can be selected from filesystem
- Upload processes without errors
- Part detail page refreshes showing new image
- Image displays on Part detail page
- Image thumbnail shows in parts list view
- Image is centered and properly sized
- Previous image is replaced (if existed)
- "Delete image" option becomes available

**Edge Cases:**
- Uploading very large image (>10MB)
- Uploading unsupported format (BMP, GIF)
- Uploading image with special characters in filename
- Uploading while image already exists

**Related Tests:**
TC-PART-DETAIL-003

---

### Part 4: Stock Tab

#### TC-PART-DETAIL-STOCK-001: View Stock Tab - No Stock

**Test ID:** TC-PART-DETAIL-STOCK-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Stock Tab

**Scenario Description:**
User views the Stock tab for a part with no stock items.

**Preconditions:**
- Part exists in system
- Part has no stock items created
- Part is not a template part
- User is on Part detail page

**Test Steps:**
1. On Part detail page, locate and click "Stock" tab
2. Observe the stock view content
3. Verify "No stock items" message or empty table is displayed
4. Look for "New Stock Item" button
5. Verify table headers if empty state shows headers:
   - Part
   - Location
   - Quantity
   - Status
   - Expiry Date (if applicable)
   - Actions

**Expected Results:**
- Stock tab is accessible and loads
- Empty state clearly indicates no stock exists
- "New Stock Item" button is visible and clickable
- No error messages appear
- Tab loads quickly

**Edge Cases:**
- Part that cannot have stock (Virtual part)
- Part with template/variant relationships

**Related Tests:**
TC-PART-DETAIL-STOCK-002, TC-PART-DETAIL-STOCK-003

---

#### TC-PART-DETAIL-STOCK-002: View Stock Tab - With Stock Items

**Test ID:** TC-PART-DETAIL-STOCK-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Stock Tab

**Scenario Description:**
User views the Stock tab for a part that has multiple stock items in different locations.

**Preconditions:**
- Part exists in system
- Stock items exist for this part:
  - Location 1: "Warehouse A" - Qty: 500
  - Location 2: "Warehouse B" - Qty: 250
  - Location 3: "Storage Cabinet" - Qty: 50
- User is on Part detail page

**Test Steps:**
1. Click "Stock" tab
2. Observe stock table content
3. Verify table displays all stock items with columns:
   - Part number/name
   - Stock item details
   - Location path
   - Quantity on hand
   - Status
   - Actions (Edit, Delete, etc.)
4. Verify total stock quantity is calculated:
   - Expected total: 500 + 250 + 50 = 800 pcs
5. Click on one stock item location to verify it's clickable
6. Verify export function is available
7. Look for stock actions menu (if items selected)

**Expected Results:**
- Stock tab displays all 3 stock items
- Locations display in hierarchical format
- Quantities are correct for each location
- Total quantity shows 800 pcs
- Stock items can be selected (checkboxes)
- Edit and Delete actions available
- Export button is visible and functional
- Table is sortable by location, quantity
- Status column shows item status

**Edge Cases:**
- Very large quantities (>1 million)
- Expired stock items in list
- Locked/readonly stock items

**Related Tests:**
TC-PART-DETAIL-STOCK-001, TC-STOCK-001

---

#### TC-PART-DETAIL-STOCK-003: Create New Stock Item from Stock Tab

**Test ID:** TC-PART-DETAIL-STOCK-003  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Stock Tab

**Scenario Description:**
User creates a new stock item for a part from the Stock tab.

**Preconditions:**
- Part exists in system
- Multiple locations exist in system
- User has stock creation permission
- User is on Part Stock tab

**Test Steps:**
1. On Stock tab, click "New Stock Item" button
2. Stock item creation dialog opens
3. Part is pre-selected (current part)
4. Enter following data:
   - Select Location: "Warehouse A > Shelf B > Bin 3"
   - Enter Quantity: 1000
   - Select Status: "OK" (from dropdown)
   - Leave Expiry Date blank
   - Leave Batch Number blank
   - Leave Serial Number blank
5. Click "Submit" button

**Expected Results:**
- Dialog closes after successful submission
- New stock item appears in Stock tab table
- Location shows as "Warehouse A > Shelf B > Bin 3"
- Quantity shows as "1000"
- Status shows as "OK"
- Stock item is immediately editable/selectable
- Total stock quantity updates to include new item

**Edge Cases:**
- Creating multiple stock items in same location
- Maximum quantity limits
- Reserved/unavailable locations

**Related Tests:**
TC-PART-DETAIL-STOCK-002, TC-STOCK-001

---

### Part 5: Bill of Materials (BOM) Tab

#### TC-PART-DETAIL-BOM-001: View BOM Tab - Assembly Part

**Test ID:** TC-PART-DETAIL-BOM-001  
**Type:** UI  
**Priority:** Critical  
**Category:** Part Detail - BOM Tab

**Scenario Description:**
User views the Bill of Materials tab for an assembly part with multiple components.

**Preconditions:**
- Assembly part exists in system with "Assembly" attribute enabled
- BOM data exists:
  - Component 1: Resistor 1K - Qty: 10
  - Component 2: Capacitor 100nF - Qty: 5
  - Component 3: LED Red - Qty: 2
  - Component 4: Arduino Uno - Qty: 1
- User is on Part detail page

**Test Steps:**
1. Click "BOM" tab on Part detail page
2. Observe BOM table with columns:
   - Reference/Line number
   - Component Part Link
   - Quantity
   - Unit
   - Notes
   - Actions
3. Verify all 4 components are listed
4. Verify quantity for each component matches expected values
5. Click on a component part link to verify navigation to component part detail
6. Navigate back to original assembly part
7. Look for BOM management buttons:
   - Add/New BOM Item
   - Edit BOM Item
   - Delete BOM Item
   - Export BOM

**Expected Results:**
- BOM tab shows all components correctly
- Component links navigate to part detail pages
- Quantities display with correct units
- BOM can be edited (with appropriate permissions)
- No validation errors appear
- BOM is formatted clearly (table or tree view)

**Edge Cases:**
- BOM with sub-assemblies (nested BOM)
- BOM with optional components (marked as optional)
- BOM with alternate components

**Related Tests:**
TC-PART-ATTRIBUTES-ASSEMBLY, TC-PART-DETAIL-BOM-002

---

#### TC-PART-DETAIL-BOM-002: Add Component to BOM

**Test ID:** TC-PART-DETAIL-BOM-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - BOM Tab

**Scenario Description:**
User adds a new component to an assembly part's BOM.

**Preconditions:**
- Assembly part exists with existing BOM
- Component parts exist in system
- User has BOM edit permission
- User is on Part BOM tab

**Test Steps:**
1. On BOM tab, click "Add Component" or "New BOM Item" button
2. BOM item creation form opens
3. Select Component Part: "Switch SPDT" from dropdown
4. Enter Quantity: 2
5. Verify Unit defaults to "pcs"
6. Enter Reference: "SW1" (optional)
7. Enter Notes: "Power switch" (optional)
8. Click "Submit"

**Expected Results:**
- New component is added to BOM
- Component appears in BOM table at bottom or relevant location
- Quantity shows as 2
- Reference shows as "SW1"
- Notes field contains "Power switch"
- BOM item can be edited or deleted

**Edge Cases:**
- Adding same component multiple times
- Adding component with conflicting quantities
- Adding non-component part to BOM (system should prevent)

**Related Tests:**
TC-PART-DETAIL-BOM-001, TC-PART-DETAIL-BOM-003

---

#### TC-PART-DETAIL-BOM-003: View BOM Tab - Non-Assembly Part

**Test ID:** TC-PART-DETAIL-BOM-003  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - BOM Tab

**Scenario Description:**
User attempts to view BOM tab for a part without Assembly attribute.

**Preconditions:**
- Part exists with "Assembly" attribute disabled/unchecked
- User is on Part detail page

**Test Steps:**
1. On Part detail page, look for "BOM" tab
2. If tab is visible, click it
3. If tab is not visible, verify its absence

**Expected Results:**
- BOM tab should NOT be visible for non-assembly parts
- Or, if tab is visible, it shows "Not applicable for non-assembly parts" message
- No option to add BOM items appears

**Edge Cases:**
- After converting part to assembly, BOM tab should appear
- After removing assembly attribute, BOM tab should disappear

**Related Tests:**
TC-PART-ATTRIBUTES-ASSEMBLY, TC-PART-DETAIL-BOM-001

---

### Part 6: Allocations Tab

#### TC-PART-DETAIL-ALLOCATIONS-001: View Allocations Tab

**Test ID:** TC-PART-DETAIL-ALLOCATIONS-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Allocations Tab

**Scenario Description:**
User views the Allocations tab showing parts allocated to builds and sales orders.

**Preconditions:**
- Part exists with "Component" or "Salable" attribute
- Stock exists for the part
- Part is allocated to:
  - Build Order 1: 100 units
  - Sales Order 1: 50 units
  - Build Order 2: 25 units
- User is on Part detail page

**Test Steps:**
1. Click "Allocations" tab
2. Observe allocation table with columns:
   - Type (Build Order / Sales Order)
   - Order Number/Link
   - Allocated Quantity
   - Status
   - Actions
3. Verify all 3 allocations are shown:
   - Build Order 1: 100 units - Status: Pending
   - Sales Order 1: 50 units - Status: Pending
   - Build Order 2: 25 units - Status: In Progress
4. Verify total allocated quantity shows: 175 units
5. Look for allocation management options

**Expected Results:**
- Allocations tab correctly displays all allocations
- Quantities match expected values
- Order links are clickable and navigate to order details
- Total allocation is calculated correctly
- Status for each allocation is accurate
- Tab only visible if part is Component or Salable

**Edge Cases:**
- Part with no allocations (empty Allocations tab)
- Part with very large allocations
- Fulfilled allocations (shouldn't show or show differently)

**Related Tests:**
TC-PART-ATTRIBUTES-COMPONENT, TC-PART-ATTRIBUTES-SALABLE

---

### Part 7: Parameters Tab

#### TC-PART-DETAIL-PARAMETERS-001: View Parameters Tab - No Parameters

**Test ID:** TC-PART-DETAIL-PARAMETERS-001  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Parameters Tab

**Scenario Description:**
User views the Parameters tab for a part with no parameters defined.

**Preconditions:**
- Part exists without parameters
- Parameter templates exist in system
- User is on Part detail page

**Test Steps:**
1. Click "Parameters" tab
2. Observe Parameters section content
3. Verify "No parameters" message or empty state
4. Look for "Add Parameter" or "New Parameter" button

**Expected Results:**
- Parameters tab displays empty state message
- "Add Parameter" button is visible
- No errors occur

**Edge Cases:**
- Part that cannot have parameters (some system parts)

**Related Tests:**
TC-PART-DETAIL-PARAMETERS-002

---

#### TC-PART-DETAIL-PARAMETERS-002: Add Parameter to Part

**Test ID:** TC-PART-DETAIL-PARAMETERS-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Parameters Tab

**Scenario Description:**
User adds parameters to a part using predefined parameter templates.

**Preconditions:**
- Part exists in system
- Parameter templates exist:
  - "Resistance" - Units: Ohm
  - "Tolerance" - Units: %
  - "Power Rating" - Units: Watt
- User is on Part Parameters tab
- User has parameter edit permission

**Test Steps:**
1. On Parameters tab, click "Add Parameter" button
2. Parameter creation form opens
3. Step 1 - Select Parameter Template:
   - Click dropdown for "Parameter Template"
   - Select "Resistance"
4. Step 2 - Enter Parameter Value:
   - Enter Data field: "10k"
   - Units field auto-populates: "Ω" (Ohm)
5. Click "Submit"
6. Return to Parameters tab
7. Add second parameter:
   - Click "Add Parameter"
   - Select Template: "Tolerance"
   - Enter Data: "1"
   - Units: "%"
   - Click "Submit"

**Expected Results:**
- Two parameters are successfully added to part:
  - Resistance: 10kΩ
  - Tolerance: 1%
- Parameters display in Parameters tab table
- Each parameter shows:
  - Template Name
  - Data Value
  - Units
  - Edit/Delete actions
- Parameters persist after page reload
- Parameters can be edited by clicking edit action
- Parameters can be deleted

**Edge Cases:**
- Parameter value with unit conversion (e.g., entering "10000" for 10k Ω)
- Invalid unit for parameter
- Creating duplicate parameters
- Parameter with no units

**Related Tests:**
TC-PART-DETAIL-PARAMETERS-001, TC-PART-DETAIL-PARAMETERS-003

---

#### TC-PART-DETAIL-PARAMETERS-003: Edit and Delete Parameter

**Test ID:** TC-PART-DETAIL-PARAMETERS-003  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Parameters Tab

**Scenario Description:**
User edits and deletes existing part parameters.

**Preconditions:**
- Part exists with parameters:
  - Resistance: 10kΩ
  - Tolerance: 1%
- User is on Part Parameters tab
- User has parameter edit permission

**Test Steps:**
1. In Parameters table, locate "Resistance" parameter
2. Click "Edit" action button
3. Edit form opens with current values:
   - Template: "Resistance"
   - Data: "10k"
   - Units: "Ω"
4. Change Data field to "20k"
5. Click "Submit"
6. Verify parameter updates: "20kΩ"
7. Click "Delete" action for "Tolerance" parameter
8. Confirm deletion in modal dialog
9. Click "Confirm" button

**Expected Results:**
- Resistance parameter updates to 20kΩ
- Table immediately reflects change
- Tolerance parameter is removed from table
- Only Resistance parameter remains
- No errors during edit/delete operations
- Changes persist on page reload

**Edge Cases:**
- Deleting all parameters
- Editing parameter to invalid value (system should prevent)
- Attempting edit without permission

**Related Tests:**
TC-PART-DETAIL-PARAMETERS-002

---

### Part 8: Variants Tab

#### TC-PART-DETAIL-VARIANTS-001: View Variants Tab - Template Part

**Test ID:** TC-PART-DETAIL-VARIANTS-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Variants Tab

**Scenario Description:**
User views the Variants tab for a template part with existing variants.

**Preconditions:**
- Template part exists in system with "Template" attribute enabled
- Part has variants:
  - Widget-01 (Variant 1)
  - Widget-02 (Variant 2)
  - Widget-03 (Variant 3)
- User is on Part detail page for template part

**Test Steps:**
1. Click "Variants" tab
2. Observe variants table with columns:
   - Variant Name
   - Variant Number (if applicable)
   - Description
   - Quantity in Stock
   - Actions
3. Verify all 3 variants are displayed
4. Click on one variant link (e.g., "Widget-01")
5. Verify navigation to variant part detail page
6. Navigate back to template part

**Expected Results:**
- Variants tab shows all variants clearly
- Each variant is clickable and links to its detail page
- Variant stock quantities display correctly
- Variants table includes management columns (Edit, Delete, etc.)
- No sorting/filtering issues with variants

**Edge Cases:**
- Template with no variants
- Template with very many variants (100+)
- Variant with same name as template

**Related Tests:**
TC-PART-ATTRIBUTES-TEMPLATE, TC-PART-DETAIL-VARIANTS-002

---

#### TC-PART-DETAIL-VARIANTS-002: Create New Variant

**Test ID:** TC-PART-DETAIL-VARIANTS-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Variants Tab

**Scenario Description:**
User creates a new variant from a template part.

**Preconditions:**
- Template part exists with "Template" attribute enabled
- Part exists with 2 existing variants
- User is on Part Variants tab
- User has part creation permission

**Test Steps:**
1. On Variants tab, click "New Variant" button
2. Duplicate Part form opens (variant creation uses duplicate form)
3. Form is pre-configured:
   - Category: Same as template
   - Template reference: Set to current template part
4. Configure variant fields:
   - Part Name: "Widget-04"
   - IPN: "WID-04"
   - Description: "Variant 4 of Widget template"
5. Leave Template-specific fields as inherited from template
6. Click "Submit"

**Expected Results:**
- New variant is created successfully
- Variant appears in Variants tab
- Variant is linked to template part
- Variant can act as independent part
- Variant stock is separate from template stock
- Variant stock quantity aggregates into template stock view

**Edge Cases:**
- Creating variant with duplicate name
- Creating variant with duplicate IPN
- Creating variant for non-template part (should not be available)

**Related Tests:**
TC-PART-ATTRIBUTES-TEMPLATE, TC-PART-DETAIL-VARIANTS-001

---

### Part 9: Test Templates Tab

#### TC-PART-DETAIL-TEST-TEMPLATES-001: View Test Templates Tab

**Test ID:** TC-PART-DETAIL-TEST-TEMPLATES-001  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Test Templates Tab

**Scenario Description:**
User views the Test Templates tab for a testable part with defined test templates.

**Preconditions:**
- Part exists with "Testable" attribute enabled
- Test templates defined for part:
  - "Continuity Test"
  - "Voltage Test"
  - "Current Test"
- User is on Part detail page

**Test Steps:**
1. Click "Test Templates" tab
2. Observe test templates table with columns:
   - Test Name
   - Test Description
   - Template Status
   - Actions (Edit, Delete, etc.)
3. Verify all 3 test templates are displayed
4. Click on test template link or edit button
5. Review test template details

**Expected Results:**
- Test Templates tab displays all defined tests
- Each test shows name and description
- Test templates can be edited or deleted
- Tab only visible if part has "Testable" attribute
- No validation errors

**Edge Cases:**
- Part with no test templates
- Part without testable attribute (tab should not show)
- Test templates with very long names

**Related Tests:**
TC-PART-ATTRIBUTES-TESTABLE

---

### Part 10: Revisions Tab (Not always visible)

#### TC-PART-DETAIL-REVISIONS-001: View Revisions Tab - Multiple Revisions

**Test ID:** TC-PART-DETAIL-REVISIONS-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Revisions Tab

**Scenario Description:**
User views the Revisions tab for a part with multiple revisions.

**Preconditions:**
- Revisions feature is enabled in system settings
- Part exists with revisions:
  - Part Name: "Widget"
  - Revision A
  - Revision B
  - Revision C (current)
- User is viewing Revision C
- User is on Part detail page

**Test Steps:**
1. Look for Revision Selector dropdown at top of part page
2. Click dropdown to see revision list
3. Observe available revisions:
   - Revision A
   - Revision B
   - Revision C (current - marked or highlighted)
4. Select "Revision A" from dropdown
5. Page updates to show Revision A details
6. Verify part details reflect Revision A:
   - BOM may differ
   - Parameters may differ
   - Stock is separate by revision
7. Select "Revision B" to navigate to that revision

**Expected Results:**
- Revision selector shows all available revisions
- Clicking revision in selector updates page content
- Current revision is visually indicated
- Part details update correctly for selected revision
- Stock levels are revision-specific
- BOM is revision-specific
- URL or page identifier updates to reflect selected revision

**Edge Cases:**
- Part with only one revision (revision selector should not show)
- Archived revisions
- Locked revisions

**Related Tests:**
TC-PART-REVISIONS-001, TC-PART-DETAIL-REVISIONS-002

---

### Part 11: Attachments Tab

#### TC-PART-DETAIL-ATTACHMENTS-001: View and Upload Attachments

**Test ID:** TC-PART-DETAIL-ATTACHMENTS-001  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Attachments Tab

**Scenario Description:**
User views existing attachments and uploads a new attachment (datasheet).

**Preconditions:**
- Part exists in system
- One existing attachment: "datasheet_v1.pdf"
- User has attachment upload permission
- PDF file available for upload: "datasheet_v2.pdf"
- User is on Part detail page

**Test Steps:**
1. Click "Attachments" tab
2. Observe existing attachment in table:
   - Filename: "datasheet_v1.pdf"
   - Upload date/time
   - Actions (Download, Delete, Edit)
3. Click "Add Attachment" or "Upload File" button
4. File picker dialog opens
5. Select "datasheet_v2.pdf" from filesystem
6. Click "Open" or "Select"
7. Optional: Enter Comment: "Updated datasheet with corrections"
8. Click "Upload" or "Submit"
9. Wait for upload to complete

**Expected Results:**
- New attachment uploads successfully
- New file appears in Attachments table
- Both attachments are listed:
  - datasheet_v1.pdf
  - datasheet_v2.pdf
- Each attachment shows:
  - Filename
  - Upload date/time
  - File size
  - Download link
  - Delete button
- Files can be downloaded by clicking link
- File list persists on page reload

**Edge Cases:**
- Uploading very large file (>50MB)
- Uploading unsupported file type
- Uploading file with same name as existing attachment
- Uploading corrupted/invalid file

**Related Tests:**
TC-PART-DETAIL-ATTACHMENTS-002

---

#### TC-PART-DETAIL-ATTACHMENTS-002: Delete Attachment

**Test ID:** TC-PART-DETAIL-ATTACHMENTS-002  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Attachments Tab

**Scenario Description:**
User deletes an attachment from the part.

**Preconditions:**
- Part exists with 2 attachments
- User is on Part Attachments tab
- User has attachment delete permission

**Test Steps:**
1. In Attachments table, locate "datasheet_v1.pdf"
2. Click "Delete" button on that attachment row
3. Confirmation modal appears asking to confirm deletion
4. Modal shows: "Are you sure you want to delete this attachment?"
5. Click "Confirm" or "Yes" button

**Expected Results:**
- Attachment is deleted successfully
- File disappears from Attachments table
- Only "datasheet_v2.pdf" remains
- Confirmation modal closes
- No error messages appear

**Edge Cases:**
- Deleting last attachment
- Attempting delete without permission
- Deleting attachment while uploading another

**Related Tests:**
TC-PART-DETAIL-ATTACHMENTS-001

---

### Part 12: Related Parts Tab

#### TC-PART-DETAIL-RELATED-PARTS-001: View Related Parts

**Test ID:** TC-PART-DETAIL-RELATED-PARTS-001  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Related Parts Tab

**Scenario Description:**
User views related parts linked to a part.

**Preconditions:**
- Part exists with related parts configured:
  - Related Part 1: "Widget Component A"
  - Related Part 2: "Widget Component B"
  - Related Part 3: "Widget Alternative"
- Related Parts feature is enabled in system settings
- User is on Part detail page

**Test Steps:**
1. Click "Related Parts" tab
2. Observe Related Parts table with columns:
   - Part Number/Link
   - Part Name
   - Description
   - Relationship Type (if applicable)
   - Actions
3. Verify all 3 related parts are displayed
4. Click on related part link to navigate to its detail page
5. Navigate back to original part

**Expected Results:**
- Related Parts tab shows all linked parts
- Parts are clickable and linked correctly
- Each row shows relevant part information
- Tab only visible if related parts feature is enabled
- Related parts table displays correctly

**Edge Cases:**
- Part with no related parts (tab shows empty state)
- Related parts feature disabled (tab should not show)
- Self-referential related part (should prevent)

**Related Tests:**
TC-PART-DETAIL-RELATED-PARTS-002

---

#### TC-PART-DETAIL-RELATED-PARTS-002: Add Related Part

**Test ID:** TC-PART-DETAIL-RELATED-PARTS-002  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Detail - Related Parts Tab

**Scenario Description:**
User adds a new related part to a part.

**Preconditions:**
- Part exists with 2 existing related parts
- Related parts feature is enabled
- User is on Part Related Parts tab
- User has edit permission
- Other parts exist in system for linking

**Test Steps:**
1. On Related Parts tab, click "Add Related Part" or "Link Part" button
2. Dialog opens to select related part
3. Search or select part: "Resistor Network 10k"
4. Click "Select" or "Add"
5. Related part is added to list

**Expected Results:**
- New related part appears in Related Parts table
- "Resistor Network 10k" is now shown as related
- Relationship appears in Related Parts tab
- No errors occur during adding

**Edge Cases:**
- Adding same part as related (creates circular reference)
- Adding part that's already related
- Adding non-existent part

**Related Tests:**
TC-PART-DETAIL-RELATED-PARTS-001

---

### Part 13: Suppliers Tab

#### TC-PART-DETAIL-SUPPLIERS-001: View Suppliers Tab - Purchaseable Part

**Test ID:** TC-PART-DETAIL-SUPPLIERS-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Suppliers Tab

**Scenario Description:**
User views the Suppliers tab for a purchaseable part with multiple suppliers and manufacturers.

**Preconditions:**
- Part exists with "Purchaseable" attribute enabled
- Supplier data configured:
  - Supplier 1: "Supplier Corp" - Part #: "SUP-001"
  - Supplier 2: "Vendor Inc" - Part #: "VN-002"
  - Manufacturer: "OEM Corporation" - Part #: "OEM-100"
- User is on Part detail page

**Test Steps:**
1. Click "Suppliers" tab
2. Observe Suppliers section with table showing:
   - Supplier Name (link)
   - Supplier Part Number
   - Manufacturer
   - MPN (Manufacturer Part Number)
   - Actions
3. Verify both suppliers are listed
4. Verify manufacturer is listed (if applicable)
5. Click on supplier link to navigate to supplier company page
6. Navigate back to part

**Expected Results:**
- Suppliers tab displays all supplier relationships
- Suppliers and manufacturers are clearly separated
- Supplier links are clickable
- Supplier part numbers are correct
- Manufacturer information is displayed
- Tab only visible if part is Purchaseable
- No errors or missing data

**Edge Cases:**
- Part without suppliers (tab exists but empty)
- Part without manufacturer
- Non-purchaseable part (tab should not show)
- Suppliers with same part number

**Related Tests:**
TC-PART-ATTRIBUTES-PURCHASABLE, TC-PART-DETAIL-SUPPLIERS-002

---

#### TC-PART-DETAIL-SUPPLIERS-002: Add Supplier Part

**Test ID:** TC-PART-DETAIL-SUPPLIERS-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Detail - Suppliers Tab

**Scenario Description:**
User adds a new supplier part link to a purchaseable part.

**Preconditions:**
- Part exists with Purchaseable attribute
- User is on Part Suppliers tab
- User has supplier edit permission
- Suppliers exist in system

**Test Steps:**
1. On Suppliers tab, click "Add Supplier Part" button
2. Supplier Part creation form opens
3. Select Supplier: "Tech Distributors"
4. Enter Supplier Part Number: "TECH-12345"
5. Enter Supplier SKU (if applicable): "SKU-98765"
6. Select Manufacturer (optional): "Acme Corp"
7. Enter MPN: "ACM-54321"
8. Configure pricing (if pricing module enabled):
   - Unit price: 15.50
   - Currency: USD
9. Click "Submit"

**Expected Results:**
- New supplier part is linked successfully
- Supplier appears in Suppliers table:
  - Supplier: "Tech Distributors"
  - Supplier Part Number: "TECH-12345"
  - Manufacturer: "Acme Corp"
  - MPN: "ACM-54321"
- Supplier link is clickable
- Pricing is displayed (if configured)
- No errors or validation issues

**Edge Cases:**
- Adding supplier without supplier number
- Adding same supplier twice
- Invalid manufacturer reference
- Duplicate SKU

**Related Tests:**
TC-PART-DETAIL-SUPPLIERS-001

---

## PART CATEGORIES & FILTERING

### Part 14: Part Categories

#### TC-PART-CATEGORIES-001: Navigate to Part Category

**Test ID:** TC-PART-CATEGORIES-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Categories

**Scenario Description:**
User navigates to a part category and views its contents.

**Preconditions:**
- Category hierarchy exists:
  - Electronics (parent)
    - Passive Components (child)
      - Resistors (grandchild)
      - Capacitors (grandchild)
    - Semiconductors (child)
- Parts exist in various categories
- User is on Parts page

**Test Steps:**
1. Navigate to Parts page
2. Click on "Categories" section or breadcrumb to see category tree
3. Or click on category name from anywhere (e.g., from part list)
4. Navigate to "Electronics"
5. Observe category detail page showing:
   - Category name and description
   - Subcategories list
   - Parts in this category (if any)
6. Click on "Passive Components" subcategory
7. View Passive Components category
8. Click on "Resistors" category
9. View all parts in Resistors category

**Expected Results:**
- Category navigation is smooth and intuitive
- Category detail page displays:
  - Category name and breadcrumb hierarchy
  - Description (if available)
  - List of subcategories with part counts
  - List of parts in category with thumbnails, names, stock levels
- Category filtering works correctly
- Parts are filtered to show only those in selected category
- Breadcrumb allows jumping between levels
- No missing or orphaned categories

**Edge Cases:**
- Empty category (no parts or subcategories)
- Very large category (many parts/subcategories)
- Category with very long name

**Related Tests:**
TC-PART-CATEGORIES-002

---

#### TC-PART-CATEGORIES-002: Filter Parts by Category

**Test ID:** TC-PART-CATEGORIES-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Categories

**Scenario Description:**
User filters part list to show only parts in a specific category and subcategories.

**Preconditions:**
- Part category hierarchy exists
- Parts exist in various categories:
  - "Resistors" category: 50 parts
  - "Capacitors" category: 30 parts
  - "Electronics > Passive Components": 80 total parts
- User is on Parts list page

**Test Steps:**
1. On Parts page, locate filter options
2. Click on "Category" filter or dropdown
3. Select category: "Passive Components"
4. Observe filter is applied
5. Part list updates to show only parts in:
   - Resistors (50 parts)
   - Capacitors (30 parts)
   - Any other subcategories under Passive Components
6. Verify part count shows: 80 parts
7. Change filter to "Resistors" only
8. Verify ONLY "Resistors" parts show (50 parts)
9. Clear category filter to show all parts

**Expected Results:**
- Category filter works correctly
- Part list updates immediately when filter changes
- Part count updates to reflect filter
- Filtered parts are accurate
- Can apply multiple filters combined
- Filter can be cleared/reset
- No parts from other categories appear in filtered results

**Edge Cases:**
- Filtering by category with no parts
- Filtering by category with very many parts
- Combining category filter with other filters

**Related Tests:**
TC-PART-CATEGORIES-001, TC-PART-CATEGORIES-003

---

#### TC-PART-CATEGORIES-003: Parametric Table - Category View

**Test ID:** TC-PART-CATEGORIES-003  
**Type:** UI  
**Priority:** High  
**Category:** Part Categories - Parametric Filtering

**Scenario Description:**
User views parts in a category using parametric table view with parameter-based filtering and sorting.

**Preconditions:**
- Category exists: "Resistors"
- Parts in category have parameters:
  - Resistance (Ohm)
  - Tolerance (%)
  - Power Rating (Watt)
- Parts:
  - 1K Ohm, 1%, 1/4W
  - 10K Ohm, 5%, 1/2W
  - 100K Ohm, 1%, 1/4W
  - etc. (multiple parts with different parameters)
- User is viewing Resistors category

**Test Steps:**
1. On Resistors category page, look for "Parametric View" button
2. Click "Parametric View" to switch to parametric table
3. Observe table showing:
   - All resistor parts as rows
   - Part name and basic info columns
   - Parameter columns: Resistance, Tolerance, Power Rating
4. Click "Parametric View" settings/options:
   - Add additional parameter columns if available
5. Test parameter filtering:
   - Click filter button on "Resistance" column
   - Set filter: "Resistance > 10k Ω"
   - Apply filter
   - Table updates to show only resistors > 10kΩ
6. Add second parameter filter:
   - Click filter on "Tolerance" column
   - Set filter: "Tolerance = 1%"
   - Apply filter
   - Table shows resistors > 10kΩ AND Tolerance = 1%
7. Test parameter sorting:
   - Click "Resistance" column header
   - Parts sort by resistance (ascending/descending)

**Expected Results:**
- Parametric table displays with parameter columns
- Parameter filtering works correctly
- Multiple parameter filters can be combined
- Filters are cumulative (AND logic)
- Sorting by parameter value works
- Unit-aware filtering works (e.g., 10k = 10000 Ω)
- Table updates dynamically on filter/sort changes
- Only matching parts display after filtering
- Filter indicators show which filters are active

**Edge Cases:**
- Filtering with incompatible units
- Very complex filter combinations
- Empty result (no parts match filter)
- Parameter-less parts in category

**Related Tests:**
TC-PART-CATEGORIES-001, TC-PART-CATEGORIES-002

---

## PART ATTRIBUTES & CONFIGURATION

### Part 15: Part Attributes

#### TC-PART-ATTRIBUTES-TEMPLATE: Enable/Disable Template Attribute

**Test ID:** TC-PART-ATTRIBUTES-TEMPLATE  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Template

**Scenario Description:**
User enables the Template attribute for a part to allow variants.

**Preconditions:**
- Part exists: "Widget Base"
- Template attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, click "Show Part Details" toggle (if needed)
2. Locate "Details" tab or scroll to part options section
3. Find "Template" toggle/checkbox in Part Attributes section
4. Current state: Toggle is OFF/Unchecked
5. Click "Template" toggle to enable it
6. Toggle state changes to ON/Checked (visual indication: green, slider position, etc.)
7. Page saves changes automatically (or click Save if required)
8. Navigate away and back to part detail page
9. Verify "Template" attribute is still enabled

**Expected Results:**
- Template toggle successfully changes state
- "Variants" tab becomes visible on part detail page
- Part can now have variants created
- "New Variant" button appears in Variants tab
- Template attribute persists after page reload
- Part change is logged in system

**Edge Cases:**
- Converting existing part with BOM to template (may have restrictions)
- Template with existing stock (behavior depends on system rules)
- Converting template back to non-template (removing template attribute)

**Related Tests:**
TC-PART-ATTRIBUTES-ASSEMBLY, TC-PART-DETAIL-VARIANTS-001

---

#### TC-PART-ATTRIBUTES-ASSEMBLY: Enable/Disable Assembly Attribute

**Test ID:** TC-PART-ATTRIBUTES-ASSEMBLY  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Assembly

**Scenario Description:**
User enables the Assembly attribute for a part to allow BOM configuration.

**Preconditions:**
- Part exists: "Circuit Board Assembly"
- Assembly attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes section
2. Find "Assembly" toggle/checkbox
3. Current state: Toggle is OFF/Unchecked
4. Click "Assembly" toggle to enable it
5. Toggle changes to ON/Checked
6. Verify "BOM" tab becomes visible
7. Navigate to BOM tab
8. Verify "Add Component" button is available
9. Return to Details, disable Assembly attribute
10. Verify BOM tab disappears

**Expected Results:**
- Assembly attribute toggle works correctly
- BOM tab appears when Assembly is enabled
- BOM tab disappears when Assembly is disabled
- Cannot add BOM items when Assembly is disabled
- Change persists after page reload
- Part stock can be managed independently of assembly status

**Edge Cases:**
- Enabling assembly for part with existing BOM
- Disabling assembly for part with components in BOM (system should warn)
- Part with both Template and Assembly attributes

**Related Tests:**
TC-PART-ATTRIBUTES-COMPONENT, TC-PART-DETAIL-BOM-001

---

#### TC-PART-ATTRIBUTES-COMPONENT: Enable/Disable Component Attribute

**Test ID:** TC-PART-ATTRIBUTES-COMPONENT  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Component

**Scenario Description:**
User enables the Component attribute for a part so it can be used in assemblies.

**Preconditions:**
- Part exists: "Resistor 1K"
- Component attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes section
2. Find "Component" toggle/checkbox
3. Current state: Toggle is OFF/Unchecked
4. Click "Component" toggle to enable it
5. Toggle changes to ON/Checked
6. Verify change is saved
7. This part can now be added to BOM of assembly parts
8. Verify by creating/editing an assembly BOM and adding this part

**Expected Results:**
- Component attribute can be enabled/disabled
- Part becomes available for selection when adding to BOM
- Part can be used in multiple assembly BOMs
- Component status is displayed correctly

**Edge Cases:**
- Component with virtual attribute (may have restrictions)
- Part with very high stock quantity as component

**Related Tests:**
TC-PART-ATTRIBUTES-ASSEMBLY, TC-PART-DETAIL-BOM-002

---

#### TC-PART-ATTRIBUTES-PURCHASABLE: Enable/Disable Purchaseable Attribute

**Test ID:** TC-PART-ATTRIBUTES-PURCHASABLE  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Purchaseable

**Scenario Description:**
User enables the Purchaseable attribute to mark part as available for purchase.

**Preconditions:**
- Part exists: "FTDI FT232RL Chip"
- Purchaseable attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes
2. Find "Purchaseable" toggle/checkbox
3. Toggle is OFF/Unchecked
4. Click "Purchaseable" to enable it
5. Toggle changes to ON/Checked
6. "Suppliers" tab becomes visible
7. Click Suppliers tab to verify it's available
8. Navigation tab shows options for adding suppliers
9. Disable Purchaseable attribute
10. Verify Suppliers tab disappears

**Expected Results:**
- Purchaseable attribute controls Suppliers tab visibility
- When enabled: Suppliers tab appears and can add supplier parts
- When disabled: Suppliers tab is hidden
- Part can be added to purchase orders only when Purchaseable is enabled
- Attribute persists after page reload

**Edge Cases:**
- Part with existing suppliers but Purchaseable disabled (system should handle)
- Disabling Purchaseable with pending purchase orders

**Related Tests:**
TC-PART-DETAIL-SUPPLIERS-001

---

#### TC-PART-ATTRIBUTES-SALABLE: Enable/Disable Salable Attribute

**Test ID:** TC-PART-ATTRIBUTES-SALABLE  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Salable

**Scenario Description:**
User enables the Salable attribute to allow part to be sold to customers.

**Preconditions:**
- Part exists: "Widget for Resale"
- Salable attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes
2. Find "Salable" toggle/checkbox
3. Toggle is OFF/Unchecked
4. Click "Salable" to enable
5. Toggle changes to ON/Checked
6. Part becomes eligible for sales orders
7. "Allocations" tab becomes visible (if not already)
8. Disable Salable attribute
9. Verify part cannot be added to sales orders

**Expected Results:**
- Salable attribute successfully toggles
- When enabled: Part can be added to sales orders
- When disabled: Part cannot be used in sales orders
- Allocations tab visibility may be affected
- Change is saved and persists

**Edge Cases:**
- Part with pending sales orders being set to non-salable
- Trackable parts with salable attribute

**Related Tests:**
TC-PART-DETAIL-ALLOCATIONS-001

---

#### TC-PART-ATTRIBUTES-TRACKABLE: Enable/Disable Trackable Attribute

**Test ID:** TC-PART-ATTRIBUTES-TRACKABLE  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Trackable

**Scenario Description:**
User enables the Trackable attribute for parts that need serial or batch number tracking.

**Preconditions:**
- Part exists: "High-Value Component"
- Trackable attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes
2. Find "Trackable" toggle/checkbox
3. Toggle is OFF/Unchecked
4. Click "Trackable" to enable
5. Toggle changes to ON/Checked
6. Part is now trackable (serial/batch numbers required)
7. When adding stock for trackable part, serial/batch fields become required
8. Disable Trackable attribute
9. Verify serial/batch fields become optional for this part

**Expected Results:**
- Trackable attribute can be enabled/disabled
- When enabled:
  - Stock items require serial or batch number
  - Serial/batch fields are visible and required
  - Traceability features become available
- When disabled:
  - Serial/batch fields become optional
  - Traceability may be limited
- Change persists after reload

**Edge Cases:**
- Trackable part with existing non-tracked stock
- Converting to/from trackable with variant relationships

**Related Tests:**
TC-PART-DETAIL-STOCK-003

---

#### TC-PART-ATTRIBUTES-VIRTUAL: Enable/Disable Virtual Attribute

**Test ID:** TC-PART-ATTRIBUTES-VIRTUAL  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Attributes - Virtual

**Scenario Description:**
User enables Virtual attribute for a non-physical part (process step, software license, etc.).

**Preconditions:**
- Part exists: "Design Review"
- Virtual attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes
2. Find "Virtual" toggle/checkbox
3. Toggle is OFF/Unchecked
4. Click "Virtual" to enable
5. Toggle changes to ON/Checked
6. Part is marked as non-physical
7. Part can be used in BOMs but has no physical stock tracking
8. Verify no Stock tab or "Out of Stock" warnings for virtual part

**Expected Results:**
- Virtual attribute enables/disables correctly
- Part marked as virtual behaves appropriately:
  - Can be added to BOMs
  - Cannot have physical stock items
  - Allocation/availability calculated differently
  - No inventory warnings

**Edge Cases:**
- Virtual part in assembly with physical components
- Converting physical part to virtual with existing stock

**Related Tests:**
TC-PART-ATTRIBUTES-ASSEMBLY

---

#### TC-PART-ATTRIBUTES-ACTIVE-INACTIVE: Toggle Active/Inactive

**Test ID:** TC-PART-ATTRIBUTES-ACTIVE-INACTIVE  
**Type:** UI  
**Priority:** High  
**Category:** Part Attributes - Active/Inactive

**Scenario Description:**
User marks a part as inactive (obsolete) instead of deleting it.

**Preconditions:**
- Part exists: "Obsolete Component"
- Part is currently Active
- Part may have stock and historical data
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes
2. Find "Active" toggle/checkbox
3. Toggle is ON/Checked (Active by default)
4. Click "Active" toggle to disable
5. Toggle changes to OFF/Unchecked
6. Part is now marked as Inactive
7. Visual indication shows part is inactive (strikethrough, grayed out, etc.)
8. Verify part cannot be used in new BOMs or orders
9. Verify existing data is preserved
10. Re-enable Active attribute to mark part as active again

**Expected Results:**
- Active/Inactive flag toggles successfully
- When Inactive:
  - Part doesn't appear in "Create Part" dialogs for new BOMs/orders
  - Existing BOM entries with inactive part still visible (historical)
  - Part is visually marked as inactive in list views
  - Part data is preserved (not deleted)
- When Active again:
  - Part becomes available for use again
  - Part appears in selection dialogs
- Change persists after reload

**Edge Cases:**
- Marking assembly part inactive (BOMs referencing it)
- Marking part with stock inactive
- Marking part with active allocations inactive
- System preventing inactive parts in certain contexts

**Related Tests:**
TC-PART-DETAIL-001

---

#### TC-PART-ATTRIBUTES-TESTABLE: Enable/Disable Testable Attribute

**Test ID:** TC-PART-ATTRIBUTES-TESTABLE  
**Type:** UI  
**Priority:** Medium  
**Category:** Part Attributes - Testable

**Scenario Description:**
User enables Testable attribute for parts that require test certificates or test results.

**Preconditions:**
- Part exists: "High-Reliability Capacitor"
- Testable attribute is currently disabled
- User is on Part detail page
- User has part edit permission

**Test Steps:**
1. On Part detail page, locate Part Attributes
2. Find "Testable" toggle/checkbox
3. Toggle is OFF/Unchecked
4. Click "Testable" to enable
5. Toggle changes to ON/Checked
6. "Test Templates" tab becomes visible
7. Navigate to Test Templates tab
8. Option to add test templates should appear
9. Disable Testable attribute
10. Test Templates tab disappears

**Expected Results:**
- Testable attribute controls Test Templates tab visibility
- When enabled:
  - Test Templates tab is available
  - Can define required tests for stock items
  - Test results can be recorded
- When disabled:
  - Test Templates tab is hidden
  - No test requirements for stock items
- Change persists

**Edge Cases:**
- Testable part with pending test results
- Stock items awaiting test

**Related Tests:**
TC-PART-DETAIL-TEST-TEMPLATES-001

---

## PART REVISIONS

### Part 16: Part Revisions

#### TC-PART-REVISIONS-001: Create Part Revision

**Test ID:** TC-PART-REVISIONS-001  
**Type:** UI  
**Priority:** High  
**Category:** Part Revisions

**Scenario Description:**
User creates a new revision of an existing part using the Duplicate Part feature.

**Preconditions:**
- Part Revisions feature is enabled in system settings
- Part exists: "Widget Assembly"
  - Current revision: Empty or "A" (if existing)
  - IPN: "WID-ASM-001"
- User is on Part detail page
- User has part creation/duplicate permission

**Test Steps:**
1. On Part detail page, click "More Actions" or three-dot menu (top right)
2. Select "Duplicate Part" option
3. Duplicate Part form opens with fields:
   - Name: Pre-filled with "Widget Assembly"
   - Category: Pre-filled with current category
   - IPN: Pre-filled or blank
   - Revision Of: Empty (for new revision, should be set to current part)
   - Revision: Empty (for new revision number)
4. Configure form:
   - Leave Name as "Widget Assembly"
   - Set "Revision Of" to "Widget Assembly" (or current part)
   - Set "Revision" field to "B"
   - Keep IPN as-is or leave empty
5. Other fields can be modified if needed (optional):
   - Description: Same as original
   - Keywords: Same
6. Click "Submit"

**Expected Results:**
- New part revision is created successfully
- New revision displays with:
  - Name: "Widget Assembly"
  - Revision: "B"
  - Revision Of: Links to original "Widget Assembly"
- User is redirected to new revision detail page
- New revision appears in part list
- Revision selector shows multiple revisions available
- Stock for new revision is separate from original
- BOM can differ between revisions

**Edge Cases:**
- Duplicate revision number (system should prevent)
- Creating revision with non-unique IPN
- Creating revision of a template part (should be restricted)

**Related Tests:**
TC-PART-REVISIONS-002, TC-PART-REVISIONS-003

---

#### TC-PART-REVISIONS-002: Validate Revision Constraints

**Test ID:** TC-PART-REVISIONS-002  
**Type:** UI  
**Priority:** High  
**Category:** Part Revisions - Constraints

**Scenario Description:**
User attempts to create revisions that violate system constraints and verifies system validation.

**Preconditions:**
- Part exists: "Controller Board"
- Revision A exists
- Part Revisions feature enabled
- User is attempting to create new revision

**Test Steps:**

**Test 1 - Circular Reference Prevention:**
1. Create revision "B" of "Controller Board"
2. Attempt to set "Revision Of" for "Controller Board" to be "Revision B"
3. Try to submit (create circular reference)
4. System should reject with error message

**Test 2 - Unique Revision Codes:**
1. Try to create second revision with same code as existing
2. Attempt to create "Revision A" when "Revision A" already exists
3. System rejects with "Duplicate revision code" error

**Test 3 - Template Restrictions:**
1. Create a template part "Widget Template"
2. Enable "Template" attribute
3. Try to create "Revision A" of template part
4. System should reject (templates cannot have revisions)

**Test 4 - Variant Revision Constraints:**
1. Create template part "Base Template"
2. Create variant "Variant-01" from template
3. Create revision "Rev-01" of "Variant-01"
4. Attempt to create "Rev-02" with different template reference
5. System should reject (variant revision must reference same template)

**Expected Results:**
- Circular reference prevented: Error message "Cannot create circular revision reference"
- Duplicate revision rejected: Error "Revision code must be unique for this part"
- Template revision rejected: Error "Template parts cannot have revisions"
- Variant template mismatch rejected: Error "Variant revision must reference same template"
- All constraints are validated before submission
- User receives clear error messages

**Edge Cases:**
- Complex multi-level revision chains
- Attempting audit trail access for constraint violations

**Related Tests:**
TC-PART-REVISIONS-001, TC-PART-REVISIONS-003

---

#### TC-PART-REVISIONS-003: Navigate Between Revisions

**Test ID:** TC-PART-REVISIONS-003  
**Type:** UI  
**Priority:** High  
**Category:** Part Revisions - Navigation

**Scenario Description:**
User navigates between different revisions of a part using revision selector.

**Preconditions:**
- Part with multiple revisions exists:
  - Widget Assembly (base/original)
  - Widget Assembly - Revision A
  - Widget Assembly - Revision B
  - Widget Assembly - Revision C (current)
- User is viewing Revision C of Widget Assembly
- User is on Part detail page

**Test Steps:**
1. At top of part page, locate Revision Selector dropdown
2. Verify "Select Part Revision" dropdown is visible
3. Current revision should be indicated: "Revision C" or highlighted
4. Click dropdown to expand revision list
5. List shows:
   - Widget Assembly (original/base)
   - Revision A
   - Revision B
   - Revision C (marked as current)
6. Select "Revision A" from list
7. Page reloads displaying Revision A data:
   - Part name and basic info same
   - Revision field shows "A"
   - BOM may differ from Revision C
   - Stock items specific to Revision A
   - URL shows Revision A context
8. Select "Revision B" to navigate to it
9. Select original "Widget Assembly" to view base part

**Expected Results:**
- Revision selector dropdown shows all revisions
- Current revision is clearly indicated
- Clicking revision immediately navigates to it
- Page content updates to show selected revision
- All tabs (Stock, BOM, etc.) show revision-specific data
- Revision-specific stock levels display correctly
- Back/forward browser buttons work with revision navigation

**Edge Cases:**
- Very many revisions (100+) in dropdown
- Deleted revisions (should not appear)
- Archived revisions (if applicable)

**Related Tests:**
TC-PART-REVISIONS-001, TC-PART-DETAIL-REVISIONS-001

---

## NEGATIVE & BOUNDARY SCENARIOS

### Part 17: Negative Test Cases

#### TC-PART-NEGATIVE-001: Create Part with Duplicate IPN

**Test ID:** TC-PART-NEGATIVE-001  
**Type:** UI  
**Priority:** High  
**Category:** Negative Testing - Duplicate Validation

**Scenario Description:**
User attempts to create a part with an IPN that already exists in system.

**Preconditions:**
- Part exists in system with IPN: "RESIST-1K-001"
- User is on Part creation form
- IPN field already contains existing IPN from another part

**Test Steps:**
1. Navigate to Part creation form
2. Enter Part Name: "New Resistor"
3. Select Category: "Passive Components"
4. Enter IPN: "RESIST-1K-001" (duplicate of existing part)
5. Fill other required fields
6. Click "Submit"
7. Observe validation result

**Expected Results:**
- Form submission fails with validation error
- Error message displays: "IPN 'RESIST-1K-001' already exists. Please use a unique Internal Part Number."
- Form remains open with entered data preserved
- User can correct IPN and resubmit
- No duplicate part is created
- Part list is not modified

**Edge Cases:**
- Duplicate IPN in different category (should still be rejected if IPN is globally unique)
- Case-sensitive IPN matching
- IPN with special characters

**Related Tests:**
TC-PART-CREATE-001, TC-PART-CREATE-002

---

#### TC-PART-NEGATIVE-002: Create Part Missing Required Fields

**Test ID:** TC-PART-NEGATIVE-002  
**Type:** UI  
**Priority:** High  
**Category:** Negative Testing - Required Field Validation

**Scenario Description:**
User attempts to create a part without providing required fields.

**Preconditions:**
- User is on Part creation form
- Required fields: Name, Category

**Test Steps:**

**Test 1 - Missing Name:**
1. Leave Name field empty
2. Select Category: "Electronics"
3. Fill optional fields (IPN, Description, etc.)
4. Click "Submit"
5. Observe validation

Expected: Error "Part name is required" - Form rejected

**Test 2 - Missing Category:**
1. Enter Name: "Test Part"
2. Leave Category field empty
3. Fill optional fields
4. Click "Submit"
5. Observe validation

Expected: Error "Category is required" - Form rejected

**Test 3 - Missing Both Name and Category:**
1. Leave both Name and Category empty
2. Fill optional fields
3. Click "Submit"

Expected: Multiple validation errors shown

**Expected Results:**
- Form validates all required fields before submission
- Clear error messages indicate which fields are missing
- Form remains open for correction
- Data in non-required fields is preserved
- No partial part creation

**Edge Cases:**
- Name field with only spaces (should be treated as empty)
- Category with no permissions (should show error differently)

**Related Tests:**
TC-PART-CREATE-001

---

#### TC-PART-NEGATIVE-003: Invalid Category Selection

**Test ID:** TC-PART-NEGATIVE-003  
**Type:** UI  
**Priority:** Medium  
**Category:** Negative Testing - Category Validation

**Scenario Description:**
User attempts to create a part with a non-existent or invalid category.

**Preconditions:**
- User is on Part creation form
- System has valid categories but some invalid ones in data

**Test Steps:**
1. Enter Part Name: "Test Component"
2. In Category field, attempt to enter invalid/non-existent category
3. Try to directly type or select non-existent category "NonExistentCat"
4. If category is dropdown/autocomplete:
   - Type invalid category
   - Try to submit without selecting from list
5. Click "Submit"

**Expected Results:**
- Category field only allows selection from valid categories
- Autocomplete list shows only existing categories
- Cannot submit with invalid category
- Error message: "Please select a valid category"
- Or autocomplete prevents typing invalid values

**Edge Cases:**
- Category that user doesn't have permission to use
- Deleted category reference (if system allows)

**Related Tests:**
TC-PART-CREATE-001, TC-PART-CATEGORIES-001

---

#### TC-PART-NEGATIVE-004: Inactive Part Restrictions

**Test ID:** TC-PART-NEGATIVE-004  
**Type:** UI  
**Priority:** High  
**Category:** Negative Testing - Inactive Part Restrictions

**Scenario Description:**
User attempts to use an inactive part in operations where it should not be allowed.

**Preconditions:**
- Inactive part exists: "Obsolete Resistor"
- Active assembly part exists: "Circuit Board"
- User has part edit permissions
- User is on BOM tab of assembly part

**Test Steps:**

**Test 1 - Cannot add inactive part to BOM:**
1. On BOM tab, click "Add Component"
2. Attempt to select "Obsolete Resistor" (inactive) from part list
3. Either:
   - Part doesn't appear in list
   - Or part can be selected but shows warning
   - Try to submit

Expected: Either part unavailable or warning/error on submission

**Test 2 - Cannot create stock for inactive part:**
1. Navigate to inactive part detail page
2. Click Stock tab
3. Try to add stock item
4. Attempt to submit

Expected: Warning or error "Cannot create stock for inactive part"

**Test 3 - Cannot add inactive part to sales order:**
1. Navigate to Sales Order creation
2. Try to add "Obsolete Resistor" to SO line items
3. Either part doesn't appear or warning shown

**Expected Results:**
- Inactive parts cannot be used in new BOMs, Sales Orders, Build Orders
- Historical references to inactive parts are preserved
- Clear indication that part is inactive when viewed
- System prevents inactive part use through UI

**Edge Cases:**
- Re-activating inactive part (should make it available again)
- Inactive assembly with active components (should  show in BOM view but not editable)

**Related Tests:**
TC-PART-ATTRIBUTES-ACTIVE-INACTIVE

---

#### TC-PART-NEGATIVE-005: Invalid Units of Measure

**Test ID:** TC-PART-NEGATIVE-005  
**Type:** UI  
**Priority:** Medium  
**Category:** Negative Testing - UoM Validation

**Scenario Description:**
User attempts to configure invalid or incompatible units of measure for a part.

**Preconditions:**
- Part exists or being created
- Parameter with unit defined: "Resistance" with unit "Ohm"
- User is editing part or adding parameter

**Test Steps:**

**Test 1 - Parameter with incompatible unit:**
1. Add parameter to resistor part
2. Select parameter template: "Resistance" (unit: Ohm)
3. Enter value: "10 meters" (incompatible unit)
4. Try to submit

Expected: Error "Unit 'meters' incompatible with parameter 'Ohm'"

**Test 2 - Parameter with no unit when required:**
1. Select parameter template: "Resistance" (unit required)
2. Enter value: "10" (no unit specified)
3. Try to submit

Expected: Either auto-fill unit (Ohm) or error requiring unit

**Expected Results:**
- System validates unit compatibility
- Incompatible units are rejected
- Clear error messages explain the issue
- Required units cannot be omitted
- System supports unit conversion for compatible units

**Edge Cases:**
- Parameter with optional units
- Very long or unusual unit names

**Related Tests:**
TC-PART-DETAIL-PARAMETERS-002

---

#### TC-PART-NEGATIVE-006: Nonexistent Supplier in Part Import

**Test ID:** TC-PART-NEGATIVE-006  
**Type:** UI  
**Priority:** Medium  
**Category:** Negative Testing - Import Validation

**Scenario Description:**
User imports parts CSV with supplier references that don't exist.

**Preconditions:**
- Part import wizard is open
- CSV file contains:
  ```
  Part Name,Supplier,Supplier SKU
  "Component A","NonExistentCorp","SKU-001"
  "Component B","ValidSupplier","SKU-002"
  ```
- "ValidSupplier" exists in system
- "NonExistentCorp" does not exist

**Test Steps:**
1. Upload CSV file with mixed suppliers
2. Proceed through import wizard
3. On Review/Confirm step, examine validation

**Expected Results:**
- Import wizard detects invalid supplier reference
- Row with "NonExistentCorp" marked with warning/error
- Valid row with "ValidSupplier" is OK
- Options to:
  - Skip invalid rows
  - Cancel and fix CSV
  - Or system rejects entire import
- Valid part still imports if skipping invalid rows

**Edge Cases:**
- All suppliers invalid (import fails or all skipped)
- Case-sensitive supplier name matching

**Related Tests:**
TC-PART-IMPORT-002

---

### Part 18: Boundary Test Cases

#### TC-PART-BOUNDARY-001: Very Long Part Name

**Test ID:** TC-PART-BOUNDARY-001  
**Type:** UI  
**Priority:** Low  
**Category:** Boundary Testing - Field Limits

**Scenario Description:**
User creates a part with maximum length name to test field boundary.

**Preconditions:**
- User is on Part creation form
- Part name field has maximum length (typically 100-255 characters)

**Test Steps:**
1. Generate part name with 255 characters (maximum expected):
   "This is a very long part name that tests the system boundary for maximum character length in the part name field that should not exceed this limit and will be tested to ensure the system handles it correctly"
2. Enter this long name in Part Name field
3. Fill other required fields
4. Click "Submit"

**Expected Results:**
- System accepts name up to maximum allowed characters
- Text doesn't truncate in form field
- Part is created with full name
- Part name displays properly in list and detail views
- No text truncation or corruption

**Edge Cases:**
- Name exceeding maximum (system should reject or truncate with warning)
- Name with special Unicode characters

**Related Tests:**
TC-PART-CREATE-002

---

#### TC-PART-BOUNDARY-002: Very Large Stock Quantity

**Test ID:** TC-PART-BOUNDARY-002  
**Type:** UI  
**Priority:** Low  
**Category:** Boundary Testing - Quantity Limits

**Scenario Description:**
User creates stock with very large quantity to test numeric boundaries.

**Preconditions:**
- Part exists
- User is on Stock creation form

**Test Steps:**
1. Create stock item with large quantity: 999,999,999 (or system max)
2. Select location and status
3. Click "Submit"

**Expected Results:**
- System accepts large quantity value
- Stock is created with full quantity
- Quantity displays correctly in Stock tab (not truncated)
- Total stock calculation includes large quantity correctly
- No numeric overflow or corruption
- System handles arithmetic with large quantities

**Edge Cases:**
- Quantity exceeding integer maximum
- Negative quantity (should be prevented)
- Decimal quantities for countable parts

**Related Tests:**
TC-PART-DETAIL-STOCK-003

---

#### TC-PART-BOUNDARY-003: Deep Category Hierarchy

**Test ID:** TC-PART-BOUNDARY-003  
**Type:** UI  
**Priority:** Low  
**Category:** Boundary Testing - Hierarchy Depth

**Scenario Description:**
Test system with part category hierarchy of maximum depth.

**Preconditions:**
- System supports multi-level category hierarchy
- Deep category path:
  Level 1: "Electronics"
  Level 2: "Semiconductors"
  Level 3: "Microcontrollers"
  Level 4: "8-bit"
  Level 5: "ATmega"
  Level 6: "ATmega328"
  Level 7: "DIP28"

**Test Steps:**
1. Navigate through category levels using breadcrumb
2. At deepest level, create part
3. Set category to deepest level: "Electronics > Semiconductors > Microcontrollers > 8-bit > ATmega > ATmega328 > DIP28"
4. Create part with this deep category assignment
5. Verify part displays with correct category breadcrumb
6. Navigate back through breadcrumb levels

**Expected Results:**
- Breadcrumb navigation works correctly at all levels
- Part can be assigned to very deep category
- Category hierarchy displays correctly in part list and detail
- No truncation or loss of hierarchy information
- Performance acceptable with deep hierarchies

**Edge Cases:**
- System maximum depth exceeded (should handle gracefully)
- Navigation breadcrumb with many levels (UI layout)

**Related Tests:**
TC-PART-CATEGORIES-001

---

#### TC-PART-BOUNDARY-004: Maximum BOM Components

**Test ID:** TC-PART-BOUNDARY-004  
**Type:** UI  
**Priority:** Low  
**Category:** Boundary Testing - BOM Complexity

**Scenario Description:**
User creates assembly with large number of components to test BOM limits.

**Preconditions:**
- Assembly part exists
- Many unique component parts exist (at least 100)
- User is on BOM tab

**Test Steps:**
1. Systematically add many components to BOM:
   - Add 50 different component types
   - Add another 50 components
   - Total: 100+ components in BOM
2. Monitor performance and functionality
3. View BOM table with all components
4. Test sorting and filtering with large BOM
5. Export BOM

**Expected Results:**
- BOM can accommodate large number of components
- Table loads and displays all components
- No performance degradation
- Sorting/filtering work with large BOM
- Export includes all components
- No lost or corrupted data
- Scroll and navigation work smoothly

**Edge Cases:**
- Adding same component multiple times with different quantities
- Very complex sub-assembly BOMs (nested)

**Related Tests:**
TC-PART-DETAIL-BOM-001

---

#### TC-PART-BOUNDARY-005: Special Characters in Part Name and IPN

**Test ID:** TC-PART-BOUNDARY-005  
**Type:** UI  
**Priority:** Medium  
**Category:** Boundary Testing - Special Characters

**Scenario Description:**
User creates parts with various special characters in names and IPN to test system robustness.

**Preconditions:**
- User is on Part creation form
- System should support various character sets

**Test Steps:**

**Test 1 - Special symbols in name:**
1. Create part with name: "Resistor-1K/±1% (MFG#12345)"
2. IPN: "RES-1K-±1%-A"
3. Submit

Expected: Part created with special characters preserved

**Test 2 - Unicode characters:**
1. Create part with name: "Capacitor μF 100nF"
2. IPN: "CAP-100μF"
3. Submit

Expected: Unicode characters handled correctly

**Test 3 - URL special characters:**
1. Create part Name: "Component (Type=A&B)"
2. IPN: "COMP-A&B=V1"
3. Submit

Expected: URL-special characters safely handled

**Expected Results:**
- Special characters in names preserved correctly
- IPN accepts special characters
- Part names and IPNs display correctly in all views
- No encoding issues or corrupted characters
- Search and filter work with special character names
- URLs with special character parts work correctly

**Edge Cases:**
- SQL injection patterns in names (system should escape/sanitize)
- Script tags or HTML in names (should display as text, not execute)
- Very long names with many special characters

**Related Tests:**
TC-PART-CREATE-002

---

## TEST DATA REFERENCE

### Sample Test Data

| Part Type | Name | IPN | Category | Attributes | Notes |
|-----------|------|-----|----------|-----------|-------|
| Passive | Resistor 1K 1/4W | RES-1K-001 | Passive > Resistors | Component | For BOM use |
| Passive | Capacitor 100nF | CAP-100N-001 | Passive > Capacitors | Component | Ceramic |
| Semiconductor | Arduino Uno R3 | ARD-UNO-001 | Dev Boards | Component, Purchaseable | Popular dev board |
| Assembly | Circuit Board Assembly | CBA-001 | Assemblies | Assembly, Trackable | Main board |
| Virtual | Design Review | DESIGN-001 | Processes | Virtual | Not physical |
| Template | Widget Base | WID-BASE | Products | Template | Variants: WID-01, WID-02 |

### Sample Categories

```
Electronics/
  ├── Semiconductors/
  │   ├── Microcontrollers/
  │   ├── Op-Amps/
  │   └── Transistors/
  ├── Passive Components/
  │   ├── Resistors/
  │   ├── Capacitors/
  │   └── Inductors/
  ├── Optoelectronics/
  │   ├── LEDs/
  │   └── Photodiodes/
  └── Connectors/
      ├── USB/
      └── Audio Jacks/
```

### Sample Parameters

| Template Name | Unit | Description |
|---------------|------|-------------|
| Resistance | Ω (Ohm) | Electrical resistance |
| Capacitance | F (Farad) | Capacitive value |
| Tolerance | % | Component tolerance |
| Power Rating | W (Watt) | Maximum power |
| Frequency | Hz (Hertz) | Operating frequency |

---

## Execution Notes

### Prerequisites for All Tests
- InvenTree system is running and accessible
- Database is initialized with sample data or ready for import
- User account with appropriate permissions exists
- Modern web browser is used (Chrome, Firefox, Safari, Edge)
- JavaScript is enabled
- Browser cookies/sessions are cleared before test suite

### Test Execution Order
- Execute tests in logical groupings (Part Creation, then Detail Views, then Attributes)
- Prerequisite tests should pass before dependent tests
- Negative tests can be executed in any order
- Boundary tests should not affect other test execution

### Pass/Fail Criteria
- **PASS**: All expected results are achieved without errors or warnings
- **FAIL**: Any expected result is not achieved or errors occur
- **BLOCKED**: Prerequisites are not met, test cannot execute
- **SKIPPED**: Feature not available or intentionally deferred

---

**Document prepared for:** InvenTree QA Testing  
**Total Test Cases:** 74  
**Estimated Coverage:** Part Module (90%+)

