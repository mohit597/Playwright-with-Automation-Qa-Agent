# Page Object Creator - UI Element Abstraction Layer

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 5)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how to create Page Object Model (POM) classes that abstract UI elements, providing a maintainable and reusable layer for UI automation tests.

---

## 📄 Page Object Model - Core Concept

### What is a Page Object?

A Page Object encapsulates:
- UI element selectors (locators)
- Page-specific methods (actions)
- Element interactions (fill, click, verify)
- Page-specific assertions (state checks)

### Benefits

```
✓ Centralized element maintenance
✓ Reduced test duplication
✓ Easy selector updates
✓ Improved readability
✓ Better code organization
✓ Reusable across test files
✓ Consistent element naming
```

---

## 🏗️ Page Object Structure

### Directory Organization

```
pageObjects/
├── BasePage.js                (Common functionality)
├── LoginPage.js               (Login-specific)
├── DashboardPage.js           (Dashboard-specific)
├── UserManagementPage.js      (User management)
└── components/                (Reusable components)
    ├── NavigationBar.js
    ├── Sidebar.js
    ├── Modal.js
    └── SearchBar.js
```

### File Naming Convention

```
✅ LoginPage.js              (PascalCase)
✅ UserManagementPage.js     (PascalCase)
✅ CheckoutFlow.js           (Clear purpose)

❌ login.js                  (lowercase)
❌ login_page.js             (snake_case)
❌ LoginPageV2.js            (Version number)
```

---

## 🔧 Base Page Class

### Common Functionality

```javascript
/**
 * BasePage - Common page functionality
 * All page objects inherit from this class
 */
class BasePage {
  constructor(page) {
    this.page = page;
    this.timeout = 5000;  // Default timeout
  }

  // Navigation
  async navigate(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('load');
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  // Element interaction
  async click(selector) {
    await this.page.locator(selector).click();
  }

  async fill(selector, value) {
    await this.page.locator(selector).fill(value);
  }

  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  async getValue(selector) {
    return await this.page.locator(selector).inputValue();
  }

  // Verification
  async isVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  async isEnabled(selector) {
    return await this.page.locator(selector).isEnabled();
  }

  // Waits
  async waitForElement(selector) {
    await this.page.locator(selector).waitFor({ timeout: this.timeout });
  }

  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  // Error handling
  async errorHandler(action, retries = 2) {
    for (let i = 0; i < retries; i++) {
      try {
        return await action();
      } catch (error) {
        if (i === retries - 1) throw error;
        await this.page.reload();
      }
    }
  }
}

module.exports = BasePage;
```

---

## 📝 Page Object Template

### Complete Page Object Example

```javascript
/**
 * LoginPage - Login form page object
 * URL: /login
 * Elements: Email input, password input, login button
 * Description: Handles all login-related interactions
 */

import BasePage from './BasePage';
import { expect } from '@playwright/test';

class LoginPage extends BasePage {
  // ============ PAGE SELECTORS ============
  
  // Using Test IDs (PREFERRED)
  emailInput = () => this.page.locator('[data-testid="login-email"]');
  passwordInput = () => this.page.locator('[data-testid="login-password"]');
  loginButton = () => this.page.locator('[data-testid="login-button"]');
  
  // Fallback selectors (if test IDs unavailable)
  errorMessage = () => this.page.locator('[role="alert"]');
  rememberMeCheckbox = () => this.page.locator('input[type="checkbox"]');
  forgotPasswordLink = () => this.page.locator('a:has-text("Forgot Password")');
  
  // ============ PAGE METADATA ============
  
  get pageTitle() {
    return 'Login';
  }

  get pageUrl() {
    return '/login';
  }

  // ============ PAGE ACTIONS ============

  /**
   * Fill email address in login form
   * @param {string} email - Email address to enter
   * @throws Error if email input not visible
   */
  async fillEmail(email) {
    await this.emailInput().fill(email);
    
    // Verify email was entered
    const enteredEmail = await this.emailInput().inputValue();
    if (enteredEmail !== email) {
      throw new Error(`Email not filled correctly. Expected: ${email}, Got: ${enteredEmail}`);
    }
  }

  /**
   * Fill password in login form
   * @param {string} password - Password to enter
   * @throws Error if password input not visible
   */
  async fillPassword(password) {
    await this.passwordInput().fill(password);
    
    // Verify password field has value (don't verify actual value for security)
    const hasValue = await this.passwordInput().evaluate(el => el.value.length > 0);
    if (!hasValue) {
      throw new Error('Password field is empty');
    }
  }

  /**
   * Click login button and wait for navigation
   * @throws Error if button not enabled
   */
  async clickLogin() {
    // Verify button is enabled
    const isEnabled = await this.loginButton().isEnabled();
    if (!isEnabled) {
      throw new Error('Login button is disabled');
    }

    // Click button and wait for navigation
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'load', timeout: 5000 }),
      this.loginButton().click()
    ]);
  }

  /**
   * Complete login flow
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Object} Result with success status and URL
   */
  async login(email, password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();

    return {
      success: true,
      currentUrl: this.page.url(),
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Get error message text
   * @returns {string} Error message content
   */
  async getErrorMessage() {
    if (await this.errorMessage().isVisible()) {
      return await this.errorMessage().textContent();
    }
    return null;
  }

  /**
   * Check if login form is visible
   * @returns {boolean} True if form visible
   */
  async isLoginFormVisible() {
    return await Promise.all([
      this.emailInput().isVisible(),
      this.passwordInput().isVisible(),
      this.loginButton().isVisible()
    ]).then(results => results.every(r => r === true));
  }

  /**
   * Set remember me checkbox
   * @param {boolean} check - True to check, false to uncheck
   */
  async setRememberMe(check = true) {
    const checkbox = this.rememberMeCheckbox();
    const isChecked = await checkbox.isChecked();

    if (check && !isChecked) {
      await checkbox.check();
    } else if (!check && isChecked) {
      await checkbox.uncheck();
    }
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.forgotPasswordLink().click();
    await this.page.waitForNavigation();
  }

  // ============ PAGE VERIFICATION ============

  /**
   * Verify user is on login page
   * @throws Error if not on login page
   */
  async verifyPageLoaded() {
    await expect(this.page).toHaveURL(/.*login/);
    
    const isFormVisible = await this.isLoginFormVisible();
    if (!isFormVisible) {
      throw new Error('Login form not visible on page');
    }

    return true;
  }
}

export default LoginPage;
```

---

## 🎯 Selector Strategy

### Priority Ranking

```
1. Test IDs (BEST)
   [data-testid="email-input"]

2. ARIA Labels (GOOD)
   [aria-label="Email Address"]

3. CSS Classes (ACCEPTABLE)
   input[type="email"].login-email

4. Semantic HTML + Role (ACCEPTABLE)
   input[role="textbox"]

5. XPath (LAST RESORT)
   //input[@type='email'][1]
```

### Implementation Example

```javascript
class FormPage extends BasePage {
  // Selectors organized by priority
  
  // ✅ PREFERRED: Test IDs
  emailField = () => this.page.locator('[data-testid="form-email"]');
  submitButton = () => this.page.locator('[data-testid="form-submit"]');
  
  // ⚠️ FALLBACK: If test IDs not available
  nameField = () => this.page.locator('input[aria-label="Full Name"]');
  
  // ⚠️ FALLBACK: Generic selectors
  phoneField = () => this.page.locator('input[type="tel"]');
  
  // ❌ AVOID: XPath (fragile)
  // submitButton = () => this.page.locator('//button[contains(text(), "Submit")]');
}
```

---

## 🔄 Reusable Component Pattern

### Shared Components

```javascript
/**
 * Modal - Reusable modal dialog component
 * Used across multiple pages
 */
class Modal extends BasePage {
  // Modal selectors
  modalOverlay = () => this.page.locator('[role="dialog"]');
  closeButton = () => this.page.locator('[aria-label="Close"]');
  modalTitle = () => this.page.locator('h2[role="heading"]');

  async getTitle() {
    return await this.modalTitle().textContent();
  }

  async close() {
    await this.closeButton().click();
    await this.page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
  }

  async isOpen() {
    return await this.modalOverlay().isVisible();
  }
}

/**
 * LoggedInPage - Base for all pages requiring authentication
 */
class LoggedInPage extends BasePage {
  userMenu = () => this.page.locator('[data-testid="user-menu"]');
  logoutButton = () => this.page.locator('text=Logout');

  async logout() {
    await this.userMenu().click();
    await this.logoutButton().click();
    await this.page.waitForNavigation();
  }

  async getUserName() {
    return await this.userMenu().textContent();
  }
}

/**
 * DashboardPage - Inherits from LoggedInPage
 */
class DashboardPage extends LoggedInPage {
  welcomeMessage = () => this.page.locator('text="Welcome"');
  
  async verifyWelcomeMessage() {
    return await this.welcomeMessage().isVisible();
  }
}

export { Modal, LoggedInPage, DashboardPage };
```

---

## 📊 Page Method Organization

### Method Ordering Convention

```javascript
class PageObject extends BasePage {
  // 1. SELECTORS (Locators)
  element1 = () => this.page.locator('...');
  element2 = () => this.page.locator('...');

  // 2. METADATA (Page info)
  get pageUrl() { return '/url'; }
  get pageTitle() { return 'Title'; }

  // 3. CORE ACTIONS (Primary interactions)
  async action1() { /* ... */ }
  async action2() { /* ... */ }

  // 4. COMPOSITE ACTIONS (Multi-step flows)
  async complexFlow() { /* ... */ }

  // 5. VERIFICATION (State checks)
  async verifyPageState() { /* ... */ }

  // 6. HELPER METHODS (Internal utilities)
  async #privateHelperMethod() { /* ... */ }
}
```

---

## 🚫 Anti-Patterns to Avoid

```javascript
// ❌ ANTI-PATTERN: Inline selectors in tests
test('Login', async ({ page }) => {
  await page.locator('[data-testid="email"]').fill('user@example.com');
  await page.locator('[data-testid="password"]').fill('pass');
  await page.locator('button[type="submit"]').click();
});

// ✅ CORRECT: Use page object
const loginPage = new LoginPage(page);
await loginPage.login('user@example.com', 'pass');

// ❌ ANTI-PATTERN: Selectors with magic indices
photoButtons = () => this.page.locator('button').nth(3);  // Which button is 3?

// ✅ CORRECT: Specific selectors
photoButton = () => this.page.locator('[data-testid="upload-photo"]');

// ❌ ANTI-PATTERN: Multiple assertions in one method
async verifyPageState() {
  expect(this.title).toBe('Dashboard');
  expect(this.userName).toContain('John');
  expect(this.isLoggedIn).toBe(true);
  expect(this.notificationCount).toBe(5);
}

// ✅ CORRECT: Single responsibility
async verifyPageTitle() {
  expect(this.title).toBe('Dashboard');
}

// ❌ ANTI-PATTERN: Test logic in page objects
async deleteUser() {
  if (await this.confirmDialog().isVisible()) {
    await this.confirmButton().click();
  }
  // Too much logic - hard to test page object itself
}

// ✅ CORRECT: Simple actions
async deleteUser() {
  await this.deleteButton().click();
  await this.confirmButton().click();
}
```

---

## 🔍 Element Detection Algorithm

### Process for Creating Page Objects

```
1. Analyze HTML Structure
   └─ Identify all interactive elements

2. Evaluate Selectors (Priority ranking)
   └─ Test ID → ARIA → CSS → Role → XPath

3. Create Selectors
   └─ Add to page object

4. Validate Selectors
   └─ Test with Playwright's locator tools

5. Create Action Methods
   └─ Wrap selectors in semantic methods

6. Add Verification Methods
   └─ State checks and assertions

7. Document Methods
   └─ JSDoc comments with usage

8. Test Page Object
   └─ Verify all selectors work
```

---

## 📋 Page Object Checklist

When creating a page object, verify:

```
✓ All interactive elements have selectors
✓ Selectors follow priority ranking
✓ Methods have clear, semantic names
✓ JSDoc comments on all public methods
✓ No test logic in page objects
✓ Error handling for missing elements
✓ Proper inheritance from BasePage
✓ Related components grouped together
✓ Actions method name starts with verb
✓ Verification method name starts with "verify"
✓ No hardcoded test data
✓ Reusable across multiple tests
✓ Timeout handling for async operations
✓ All methods properly async/await
✓ Ready for code reusability scanning
```

---

## 📊 Page Object Metrics

Track these metrics:

```
Methods per page object:    3-15 (recommended)
Selectors per page:         3-20
Lines per file:             < 400 LOC
Reusability score:          > 80%
Selector specificity:       100% (no generic selectors)
Documentation coverage:     100% (all public methods)
```

---

## 🚫 Halt Conditions

Halt page object creation if:

1. ❌ HTML source not accessible or empty
2. ❌ No unique selectors can be identified
3. ❌ Selectors are extremely fragile (index-based, XPath only)
4. ❌ Elements constantly change (dynamic structure)
5. ❌ Insufficient element stability for automation

**On Halt**: Report specific issues, request improved element IDs/attributes, suggest workarounds.

---

## ✅ Success Criteria

Page objects are successfully created when:

✅ All UI elements have identifiable selectors  
✅ Selectors follow priority ranking  
✅ Methods are semantic and self-documenting  
✅ No test logic in page objects  
✅ Proper error handling implemented  
✅ JSDoc comments on all methods  
✅ Inherits from BasePage correctly  
✅ Reusable across multiple tests  
✅ All selectors validated and working  
✅ Ready for test step creation  

