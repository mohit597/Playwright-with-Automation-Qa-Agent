# HTML Element Identification - UI Selector Detection

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 4, Stage 5)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how the automation agent detects, validates, and selects HTML elements for UI test automation. It ensures selectors are robust, maintainable, and perform optimally.

---

## 🔍 Selector Priority System

Always follow this priority order when identifying elements:

### Priority 1: Test IDs (BEST)
```html
<button data-testid="login-submit">Login</button>
<input data-testid="username-field" />
<div data-testid="error-message"></div>
```

**Why**: 
- Explicit intent for testing
- Never changes with design
- Reliable across browsers
- Accessible to QA engineers

**Selector Code**:
```javascript
const selector = '[data-testid="login-submit"]';
await page.click(selector);
```

### Priority 2: ARIA Labels (GOOD)
```html
<button aria-label="Close Dialog">×</button>
<input aria-label="Search Products" />
<div aria-label="Loading indicator"></div>
```

**Why**:
- Accessibility-first
- Implies user-visible label
- Stable across refactors
- Improves accessibility

**Selector Code**:
```javascript
const selector = '[aria-label="Close Dialog"]';
await page.click(selector);
```

### Priority 3: CSS Class + Content (ACCEPTABLE)
```html
<button class="btn btn-primary">Submit</button>
<a class="nav-link">Home</a>
<span class="status-badge">Active</span>
```

**Why**:
- Class names often stable
- Can be combined with role/text
- More specific than generic selectors

**Selector Code**:
```javascript
const selector = 'button.btn.btn-primary';
await page.click(selector);
// or with text
const selector = 'button:has-text("Submit")';
```

### Priority 4: Semantic HTML + Role (ACCEPTABLE)
```html
<button>Submit</button>
<nav><a href="/">Home</a></nav>
<form><input type="email" /></form>
```

**Why**:
- Built on HTML semantics
- Role-based is accessible
- Works across variations

**Selector Code**:
```javascript
const selector = 'button:has-text("Submit")';
const selector = '[role="navigation"]';
const selector = 'input[type="email"]';
```

### Priority 5: XPath (LAST RESORT)
```javascript
// Only use if absolutely necessary
const selector = '//button[contains(text(), "Submit")]';
const selector = '//*[@id="main"]/div[2]/button[1]';
```

**Why Avoid**:
- Fragile (structure changes break it)
- Hard to read/maintain
- Slower execution
- Platform-specific

---

## 🔍 Element Detection Algorithm

### Step 1: Analyze HTML

```javascript
const element = document.querySelector('button[data-testid="login"]');

Analysis:
├── Tag: button
├── Attributes: data-testid="login"
├── Content: "Click to Login"
├── Classes: ["btn", "btn-primary"]
├── Aria Labels: "Submit login form"
└── Parent: <form id="login-form">
```

### Step 2: Evaluate Selector Candidates

```
Candidates (in priority order):
1. [data-testid="login"]           ← PREFERRED
2. [aria-label="Submit login form"] ← ALTERNATIVE
3. button.btn.btn-primary           ← FALLBACK
4. form#login-form button           ← CONTEXT-BASED
5. //button[contains(text(), "Login")] ← XPATH
```

### Step 3: Validate Selector

```
Validation Checks:
✓ Selector returns exactly 1 element
✓ Selector is stable (won't change on refactor)
✓ Selector is not position-dependent
✓ Selector works in all browsers
✓ No circular dependencies
```

### Step 4: Test Selector Robustness

```javascript
// Test selector returns one element
expect(await page.locator(selector).count()).toBe(1);

// Test element is visible
expect(await page.locator(selector).isVisible()).toBe(true);

// Test element is interactive
expect(await page.locator(selector).isEnabled()).toBe(true);
```

---

## 📋 Element Classification

### Interactive Elements

Elements that users interact with:

| Element | Best Selector | Example |
|---------|---------------|---------|
| Button | `[data-testid="..."]` | `[data-testid="submit"]` |
| Link | `[data-testid="..."]` | `[data-testid="home-link"]` |
| Input | `[aria-label="..."]` | `[aria-label="Email Address"]` |
| Select | `[data-testid="..."]` | `[data-testid="country-select"]` |
| Checkbox | `[aria-label="..."]` | `[aria-label="Agree to terms"]` |
| Radio | `[aria-label="..."]` | `[aria-label="Payment method"]` |

### Content Elements

Elements that display information:

| Element | Best Selector | Example |
|---------|---------------|---------|
| Heading | `h1` / `h2` with content | `h1:has-text("Welcome")` |
| Text | `[data-testid="..."]` | `[data-testid="welcome-message"]` |
| Alert | `[role="alert"]` | `[role="alert"]:has-text("Error")` |
| Dialog | `[role="dialog"]` | `[role="dialog"] h2` |
| List | `[data-testid="..."]` | `[data-testid="user-list"]` |

---

## 🔧 Selector Strategies

### Strategy 1: Exact Match
```javascript
// Use when element attributes are unique
const selector = '[data-testid="exact-element"]';
```

### Strategy 2: Context-Based
```javascript
// Use when element context makes it unique
const selector = 'form#login [data-testid="submit"]';
const selector = '.modal [data-testid="confirm"]';
```

### Strategy 3: Attribute Partial Match
```javascript
// Use when part of attribute is unique
const selector = 'button[class*="primary"]';  // Contains
const selector = '[id^="user-"]';             // Starts with
const selector = '[aria-label$="email"]';     // Ends with
```

### Strategy 4: Multiple Attributes
```javascript
// Use when combining attributes for uniqueness
const selector = 'input[type="text"][placeholder="Search"]';
const selector = 'button.btn.btn-primary[disabled]';
```

### Strategy 5: Pseudo-Selectors
```javascript
// Use for state-based selection
const selector = 'button:enabled';
const selector = 'input:focus';
const selector = 'li:first-child';
const selector = 'div:has-text("Error")';
```

---

## 🚫 Anti-Patterns (NEVER USE)

### Anti-Pattern 1: Index-Based Selectors
```javascript
// ❌ BAD - Breaks if DOM Order Changes
const selector = 'button:nth-child(3)';
const selector = 'div[0]';

// ✅ GOOD - Semantic or Unique
const selector = '[data-testid="submit"]';
const selector = '[class="btn btn-primary"]';
```

### Anti-Pattern 2: Fragile XPath
```javascript
// ❌ BAD - Breaks on Small Changes
const selector = '/html/body/div[2]/div[1]/button[1]';
const selector = '//div/div/span[contains(text(), "Search")]';

// ✅ GOOD - Stable Selector
const selector = '[data-testid="search-button"]';
```

### Anti-Pattern 3: Generic Class Names
```javascript
// ❌ BAD - Too Generic, Multiple Matches
const selector = '.btn';
const selector = '.text';
const selector = '.container';

// ✅ GOOD - Specific Class Combination
const selector = '[data-testid="submit-btn"]';
const selector = 'button.btn.btn-primary';
```

### Anti-Pattern 4: Hard-Coded Text Content
```javascript
// ❌ BAD - Breaks with Text Changes
const selector = '//button[text() = "Click Me"]';
const selector = 'button:has-text("Exact Text")'; // If text changes...

// ✅ GOOD - Test ID or Aria Label
const selector = '[data-testid="action-button"]';
```

---

## 🔍 Detection Report Format

Generate this report after element analysis:

```
═══════════════════════════════════════════════════
🔍 ELEMENT IDENTIFICATION REPORT
═══════════════════════════════════════════════════

HTML Element Found:
  <button data-testid="login" class="btn btn-primary">Login</button>

Element Analysis:
  Type: Interactive (Button)
  Unique Identifiers: 
    ✓ data-testid="login"
    ✓ class="btn btn-primary"
    ✗ No aria-label

Selected Selector (Priority 1):
  [data-testid="login"]
  
Alternative Selectors:
  2nd choice: button.btn.btn-primary
  3rd choice: button:has-text("Login")

Validation Results:
  ✓ Selector returns 1 element
  ✓ Element is visible
  ✓ Element is enabled
  ✓ No circular dependencies
  ✓ Cross-browser compatible

Robustness Score: 95/100
  - Excellent: Uses test ID (highest priority)
  - Good: Element type is semantic
  - Minor: No aria-label for accessibility

Status: ✓ APPROVED FOR USE

═══════════════════════════════════════════════════
```

---

## 💻 Page Object Implementation

Map elements to page object methods:

```javascript
class LoginPage {
  // Property: selector
  // Method: action
  
  usernameInput = '[data-testid="username"]';
  passwordInput = '[aria-label="Password"]';
  submitButton = 'button.btn:has-text("Login")';
  errorMessage = '[data-testid="error-msg"]';
  
  async fillUsername(username) {
    await this.page.fill(this.usernameInput, username);
  }
  
  async fillPassword(password) {
    await this.page.fill(this.passwordInput, password);
  }
  
  async clickSubmit() {
    await this.page.click(this.submitButton);
  }
  
  async getErrorMessage() {
    return await this.page.textContent(this.errorMessage);
  }
}
```

---

## 🛑 Halt Conditions

Halt element identification if:

1. ❌ Element cannot be uniquely identified
2. ❌ Multiple elements match the selector
3. ❌ Element uses index-based positioning
4. ❌ Selector is fragile (>90% similarity change on refactor)
5. ❌ Element is dynamically generated without stable ID

**On Halt**: Report findings and request developer to add test ID or aria-label.

---

## ✅ Success Criteria

Element identification is successful when:

✅ Selector follows priority order  
✅ Element uniquely identified  
✅ Selector is stable and maintainable  
✅ Selector works across all browsers  
✅ Report generated and validated  
✅ Page object properly abstracted  
✅ No fragile selectors used  
✅ Accessibility considered  

