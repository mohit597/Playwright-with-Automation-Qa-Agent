# Code Reusability Scanner - Detection & Prevention

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 5, 9, 10)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how the automation agent scans for code duplication and enforces maximum reusability. It prevents redundant code generation and promotes DRY (Don't Repeat Yourself) principles.

---

## 🔍 Scanning Mechanism

### When Scans Execute

1. **Stage 5 - After Page Object Generation**
   - Scans: New page objects against existing page objects
   - Detects: Duplicate selectors, duplicate methods
   - Action: Flag conflicts, suggest consolidation

2. **Stage 9 - Cross-File Refinement (Comprehensive)**
   - Scans: All generated files + existing codebase
   - Detects: Duplicate methods, utility functions, test steps
   - Action: Refactor to reuse existing code

3. **Stage 10 - Final Validation**
   - Scans: Final code against entire project
   - Detects: Any remaining duplications
   - Action: Report reusability score

---

## 📊 What Gets Scanned

### Code Elements to Scan

```
✓ Class definitions
✓ Method implementations
✓ Function definitions
✓ Helper function logic
✓ Test step patterns
✓ Assertion patterns
✓ Setup/teardown logic
✓ Test data generators
✓ Selector definitions
✓ API endpoint calls
```

---

## 🔎 Duplication Detection Algorithm

### Step 1: Extract Code Fingerprint
Every piece of code gets a "fingerprint" - a hash of its logic.

```javascript
// Example: Two similar functions
// Function 1
async function fillLoginForm(username, password) {
  await page.fill('#username', username);
  await page.fill('#password', password);
}

// Function 2
async function fillUserCredentials(user, pwd) {
  await page.fill('#username', user);
  await page.fill('#password', pwd);
}

// Fingerprint: SAME (logic is identical)
// Action: Flag as duplicate
```

### Step 2: Calculate Similarity Score

**Similarity Score Range**: 0-100%

- **90-100%**: Likely duplicate (Flag)
- **70-89%**: High similarity (Review)
- **50-69%**: Moderate similarity (Consider)
- **<50%**: Dissimilar (OK to keep separate)

```javascript
// Calculation factors:
- Variable name similarity
- Method call order
- Control flow structure
- Logic patterns
- Return value patterns
```

### Step 3: Flag & Report

```
⚠️ DUPLICATION DETECTED

Existing Code:
  File: tests/pages/LoginPage.js
  Method: fillLoginForm()
  Similarity: 95%

New Code:
  Generated Method: fillCredentials()
  
Recommendation:
  ✓ REUSE existing method
  ✓ DELETE generated duplicate
```

---

## 📋 Reusability Rules

### Rule 1: Abstract Common Patterns

```javascript
// ❌ VIOLATION - Duplicated pattern
class LoginTest {
  async testLogin1() {
    page.fill('#username', 'user1');
    page.fill('#password', 'pass1');
    page.click('button');
  }
  
  async testLogin2() {
    page.fill('#username', 'user2');
    page.fill('#password', 'pass2');
    page.click('button');
  }
}

// ✅ SOLUTION - Abstracted to helper
class LoginTest {
  async login(username, password) {
    page.fill('#username', username);
    page.fill('#password', password);
    page.click('button');
  }
  
  async testLogin1() {
    await this.login('user1', 'pass1');
  }
  
  async testLogin2() {
    await this.login('user2', 'pass2');
  }
}
```

### Rule 2: Extract to Page Objects

```javascript
// ❌ VIOLATION - Duplicate element selectors
class LoginTest {
  async test1() {
    await page.fill('#username-input', 'admin');
    await page.fill('#password-input', 'pass123');
  }
}

class RegistrationTest {
  async test1() {
    await page.fill('#username-input', 'newuser');
    await page.fill('#password-input', 'pass123');
  }
}

// ✅ SOLUTION - Extract to page object
class LoginPage {
  async fillUsername(username) {
    await page.fill('#username-input', username);
  }
  
  async fillPassword(password) {
    await page.fill('#password-input', password);
  }
}

class LoginTest {
  async test1() {
    await this.loginPage.fillUsername('admin');
    await this.loginPage.fillPassword('pass123');
  }
}
```

### Rule 3: Create Utility Functions

```javascript
// ❌ VIOLATION - Duplicate assertion logic
class UserTest {
  async test1() {
    expect(errorMsg).toContain('Invalid');
    expect(errorMsg).toContain('Credentials');
    expect(errorMsg).toContain('User');
  }

  async test2() {
    expect(errorMsg).toContain('Invalid');
    expect(errorMsg).toContain('Credentials');
    expect(errorMsg).toContain('User');
  }
}

// ✅ SOLUTION - Extract to utility
// utils/assertions.js
function assertLoginError(errorMsg) {
  expect(errorMsg).toContain('Invalid');
  expect(errorMsg).toContain('Credentials');
  expect(errorMsg).toContain('User');
}

class UserTest {
  async test1() {
    assertLoginError(errorMsg);
  }

  async test2() {
    assertLoginError(errorMsg);
  }
}
```

### Rule 4: Parameterize Test Data

```javascript
// ❌ VIOLATION - Duplicate test logic with different data
class LoginTest {
  @test async testValidLogin1() {
    await login('user1', 'pass1');
    expect(page.url()).toContain('/dashboard');
  }

  @test async testValidLogin2() {
    await login('user2', 'pass2');
    expect(page.url()).toContain('/dashboard');
  }

  @test async testValidLogin3() {
    await login('admin', 'adminpass');
    expect(page.url()).toContain('/dashboard');
  }
}

// ✅ SOLUTION - Parameterized test
class LoginTest {
  @test.each([
    { user: 'user1', pass: 'pass1' },
    { user: 'user2', pass: 'pass2' },
    { user: 'admin', pass: 'adminpass' }
  ])
  async testValidLogin(user, pass) {
    await login(user, pass);
    expect(page.url()).toContain('/dashboard');
  }
}
```

---

## 🎯 Reusability Score Calculation

### Metrics

```
Reusability Score = 
  (ReusedCode / TotalCode) × 100

Where:
- ReusedCode = Lines of code that reference existing functions/utilities
- TotalCode = Total lines of generated code

Target: > 80% reusability
Acceptable: 70-80%
Needs Work: < 70%
```

### Example Calculation

```
Generated Code: 200 lines
  - 160 lines reusing existing functions
  - 40 lines new functionality

Reusability Score = (160 / 200) × 100 = 80%
Status: ✓ Acceptable
```

---

## 📋 Scanning Report Format

After each scan, generate this report:

```
═══════════════════════════════════════════════════
📊 CODE REUSABILITY SCAN REPORT
═══════════════════════════════════════════════════

Scan Type: [Stage 5 Page Objects / Stage 9 Cross-File / Stage 10 Final]
Timestamp: [Date/Time]
Files Scanned: [#]
Total Lines: [#]

REUSABILITY METRICS
───────────────────
Overall Score: 78%
Target: > 80%

Breakdown:
  ✓ Page Objects: 85% reusable
  ✓ Test Steps: 75% reusable
  ⚠ Utilities: 70% reusable [Review needed]

DUPLICATIONS DETECTED
───────────────────
[#] High similarity (90-100%)
  - [Location 1] vs [Location 2]
  - [Location 3] vs [Location 4]

[#] Medium similarity (70-89%)
  - [Location 5] vs [Location 6]

RECOMMENDATIONS
───────────────
1. Consolidate duplicate in fillForm() methods
   File: LoginPage.js vs RegistrationPage.js
   Recommendation: Extract to CommonFormPage.js
   
2. Refactor utility function validateEmail()
   File: utils/validators.js (duplicate exists)
   Recommendation: Use existing implementation

ACTIONS TAKEN
───────────────
✓ Consolidated 3 duplicate selectors
✓ Merged 2 utility functions
✓ Parameterized 5 test methods

FINAL SCORE: 82%
Status: ✓ PASSED

═══════════════════════════════════════════════════
```

---

## 🛑 Halt Conditions

The scanner HALTS if:

1. ❌ Reusability score < 60% (too much new code)
2. ❌ Cannot resolve high-similarity duplicates
3. ❌ Conflicting selectors in page objects
4. ❌ Circular dependencies in reused code

**On Halt**: Report all findings and request action before proceeding.

---

## 🔄 Consolidation Process

When duplicates are found:

### Step 1: Identify Root Cause
- Why was code duplicated?
- Was existing code not discoverable?
- Is existing code incompatible?

### Step 2: Consolidate
Choose consolidation strategy:

**Strategy A**: Merge into existing
```javascript
// Before
// file1.js
async function fillForm(data) { /* specific */ }

// file2.js
async function fillUserForm(data) { /* similar */ }

// After
// file1.js (enhanced)
async function fillForm(data, type = 'login') { /* generic */ }

// file2.js (deleted)
// reuses: fillForm(data, 'user')
```

**Strategy B**: Create shared utility
```javascript
// Before
// PageA.js - has extractTitle()
// PageB.js - has getTitle()

// After
// utils/pageUtils.js
async function extractTitle() { /* shared */ }

// PageA.js - imports extractTitle
// PageB.js - imports extractTitle
```

**Strategy C**: Create abstraction
```javascript
// Before
// LoginPage.js - fillLoginForm()
// RegistrationPage.js - fillRegistrationForm()

// After
// pages/BasePage.js - fillForm(type)
// LoginPage.js extends BasePage
// RegistrationPage.js extends BasePage
```

### Step 3: Update All References
- Update imports in all files using the old code
- Verify no broken references
- Run syntax check

### Step 4: Delete Duplicates
- Remove old duplicate code
- Clean up unused imports
- Verify no orphaned code

---

## 📊 Scope Matrix

Define what gets scanned at each location:

| Scope | Includes | Excludes |
|-------|----------|----------|
| Within Class | Methods in same class | External functions |
| Within File | All functions/classes in file | Other files |
| Across Feature | All files in same feature folder | Other features |
| Project-Wide | All test files in project | node_modules, config |

---

## 🎯 Best Practices

### Best Practice 1: DRY Over Code Lines
Prioritize eliminating duplication over code brevity.

```javascript
// ❌ WRONG - Duplicate to avoid importing
async function login(user, pass) {
  await fill('#user', user);
  await fill('#pass', pass);
  await click('button');
}

// ✅ RIGHT - Consolidate even if longer
// From LoginPage
async login(user, pass) {
  await this.fillUsername(user);
  await this.fillPassword(pass);
  await this.clickSubmit();
}

// Used in multiple test classes
await loginPage.login('admin', 'pass123');
```

### Best Practice 2: Favor Composition Over Duplication
Compose from existing pieces rather than duplicate.

```javascript
// ❌ WRONG - Duplicated step combinations
class CheckoutTest {
  async testCheckout1() {
    await login(); await addToCart(); await checkout();
  }
  async testCheckout2() {
    await login(); await addToCart(); await checkout();
  }
}

// ✅ RIGHT - Reuse composition
class CheckoutTest {
  async performCheckout() {
    await login();
    await addToCart();
    await checkout();
  }
  
  @test async testCheckout1() { await this.performCheckout(); }
  @test async testCheckout2() { await this.performCheckout(); }
}
```

### Best Practice 3: Regular Refactoring
Continuously scan and refactor as codebase grows.

```
Weekly Code Review Checklist:
□ Run reusability scanner on all new code
□ Consolidate duplications found
□ Update reusability scorecard
□ Extract common patterns to utils
□ Review cross-feature duplication
```

---

## 📋 Reusability Scorecard

Track over time:

```
PROJECT REUSABILITY SCORECARD
═════════════════════════════════════
Week 1:  75%  (Initial implementation)
Week 2:  78%  (+3% consolidation work)
Week 3:  82%  (+4% refactoring)
Week 4:  85%  (+3% shared utilities)
Target:  > 85% ✓ ACHIEVED

Top Reusable Areas:
  ✓ Page Objects: 90% (excellent)
  ✓ Utilities: 85% (good)
  ⚠ Test Steps: 78% (room for improvement)
```

---

## ✅ Success Criteria

Reusability scanning is successful when:

✅ Reusability score > 80%  
✅ No high-similarity duplicates (> 90%) remain unaddressed  
✅ Common patterns extracted to utilities  
✅ Page objects follow DRY principles  
✅ Test steps reuse common helpers  
✅ Code organized logically by feature  
✅ All imports resolve correctly  
✅ No circular dependencies  
✅ Reusability report generated post-scan  

