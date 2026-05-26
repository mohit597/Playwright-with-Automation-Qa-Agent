# Test Step Creator - Atomic Step Definition & Code Generation

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 6)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how to convert high-level test scenarios into granular, atomic test steps that are:
- Independently executable
- Reusable across multiple tests
- Verifiable with clear assertions
- Properly error-handled

---

## 📋 Atomic Step Definition

### What is an Atomic Step?

An atomic step is a single, indivisible test action that:

```
✓ Performs ONE action (not multiple)
✓ Has ONE primary assertion
✓ Is independently testable
✓ Can be reused in other tests
✓ Has clear preconditions
✓ Returns predictable result
✓ Takes < 5 seconds to execute
✓ Has explicit error handling
✓ Is descriptive and self-documenting
```

### Levels of Granularity

```
❌ TOO COARSE (Multiple actions)
"User logs in and navigates to dashboard and verifies user profile"

⚠️  MULTI-STEP (Several actions)
"User logs in and navigates to dashboard"

✅ ATOMIC (Single action)
"User enters email in login form"
"User clicks login button"
"Dashboard page loads and displays welcome message"
```

---

## 🔄 Scenario-to-Steps Conversion

### Input: Scenario

```
Feature: User Login
Scenario: Login with valid credentials

Given user is on login page
When user enters valid email
  And user enters valid password
  And user clicks login button
Then user is redirected to dashboard
  And welcome message is displayed
  And user profile data is loaded
```

### Output: Atomic Steps

```
1. Navigate to Login Page
   Action: Navigate to "/login" URL
   Expected: Login form visible, email input focused
   Assert: page.url contains "/login"

2. Fill Email Address
   Action: Enter "user@example.com" in email field
   Precondition: Email input must be visible
   Expected: Email value = "user@example.com"
   Assert: locator.inputValue() === "user@example.com"

3. Fill Password
   Action: Enter password in password field
   Precondition: Password input visible
   Expected: Password obscured (dots/asterisks)
   Assert: locator[password].value is not empty

4. Click Login Button
   Action: Click login submit button
   Precondition: Both email and password filled
   Expected: Button click registered, loading state shown
   Assert: button[type="submit"] clicked

5. Wait for Dashboard Load
   Action: Wait for dashboard page to fully load
   Precondition: Login submitted
   Expected: Page URL changes to /dashboard
   Assert: page.url contains "/dashboard"

6. Verify Welcome Message
   Action: Check for welcome message display
   Precondition: Dashboard loaded
   Expected: "Welcome, User" message visible
   Assert: locator.contains("Welcome") is visible

7. Verify Profile Data Loaded
   Action: Verify user profile populated
   Precondition: Dashboard loaded, user logged in
   Expected: Profile section contains user info
   Assert: locator("[data-testid='user-name']") contains user name
```

---

## 🛠️ Step Structure Template

### Complete Step Definition

```javascript
/**
 * STEP: [Step Name]
 * Description: [What this step does]
 * Preconditions: [What must be true before this step]
 * Action: [What the step performs]
 * Expected Result: [What should happen]
 * Error Handling: [How errors are handled]
 * Timing: [Estimated execution time]
 */

class UserLoginSteps {
  /**
   * STEP: Fill Email Input
   * Description: Enter email address in login form
   * Preconditions: User on login page, email input visible
   * Action: Clear existing value, type email
   * Expected Result: Email value set in input field
   * Error Handling: If field not found, throw error
   * Timing: ~200ms
   */
  async fillEmailAddress(page, email) {
    const emailInput = page.locator('[data-testid="login-email"]');
    
    // Validate preconditions
    await expect(emailInput).toBeVisible();
    
    // Perform action
    await emailInput.clear();  // Clear existing value
    await emailInput.fill(email);
    
    // Verify expected result
    const filledValue = await emailInput.inputValue();
    if (filledValue !== email) {
      throw new Error(`Email not filled correctly. Expected: ${email}, Got: ${filledValue}`);
    }
    
    return true;
  }

  /**
   * STEP: Click Login Button
   * Description: Submit login form by clicking button
   * Preconditions: Email and password filled
   * Action: Click login button
   * Expected Result: Form submitted, loading state visible
   * Error Handling: Wait for button enable, retry on timeout
   * Timing: ~100ms
   */
  async clickLoginButton(page) {
    const loginButton = page.locator('button[type="submit"]');
    
    // Validate preconditions
    await expect(loginButton).toBeEnabled();
    
    // Perform action
    await loginButton.click();
    
    // Verify expected result
    const isLoading = await page.locator('.loading-indicator').isVisible();
    if (!isLoading) {
      throw new Error('Loading indicator not shown after login click');
    }
    
    return true;
  }

  /**
   * STEP: Verify Dashboard Load
   * Description: Confirm user successfully logged in
   * Preconditions: Login submitted, response received
   * Action: Check page URL and dashboard elements
   * Expected Result: URL contains "/dashboard", header visible
   * Error Handling: Retry with timeout, clear session if failed
   * Timing: ~2-3 seconds (includes network delay)
   */
  async verifyDashboardLoaded(page) {
    // Wait for URL change
    await page.waitForURL(/.*dashboard/, { timeout: 5000 });
    
    // Wait for key elements
    const header = page.locator('[data-testid="dashboard-header"]');
    await expect(header).toBeVisible({ timeout: 5000 });
    
    // Validate page content
    const userGreeting = page.locator('text="Welcome"');
    await expect(userGreeting).toBeVisible();
    
    return {
      url: page.url(),
      title: await page.title(),
      timestamp: new Date().toISOString()
    };
  }
}
```

---

## 🎯 Step Decomposition Algorithm

### Process

```
1. Read Scenario
   Input: "User logs in and navigates to profile"

2. Identify Main Actions
   └─ Action 1: Fill email
   └─ Action 2: Fill password
   └─ Action 3: Click login
   └─ Action 4: Navigate to profile

3. Identify Verifications
   └─ Verify: Email field has value
   └─ Verify: Password field has value
   └─ Verify: Login button enabled
   └─ Verify: Dashboard loaded
   └─ Verify: Profile page loaded

4. Identify Wait Points
   └─ Wait: Email input visible
   └─ Wait: Password input visible
   └─ Wait: Dashboard page URL
   └─ Wait: Profile page elements

5. Combine into Atomic Steps
   STEP 1: Navigate to login and verify page loaded
   STEP 2: Fill email and verify value set
   STEP 3: Fill password and verify obscured
   STEP 4: Click login and wait for dashboard
   STEP 5: Verify dashboard page loaded
   STEP 6: Navigate to profile section
   STEP 7: Verify profile page loaded with data
```

---

## 💾 Step Storage & Organization

### By Functionality (Reusable Steps)

```
steps/
├── CommonSteps.js
│   ├── navigateToURL(url)
│   ├── fillForm(selector, value)
│   ├── clickButton(selector)
│   └── verifyElementVisible(selector)
├── LoginSteps.js
│   ├── fillEmailAddress(email)
│   ├── fillPassword(password)
│   ├── clickLoginButton()
│   └── verifyDashboardLoaded()
├── UserManagementSteps.js
│   ├── openUserSettings()
│   ├── updateUserProfile(data)
│   └── verifyProfileUpdated()
└── CheckoutSteps.js
    ├── addItemToCart(item)
    ├── fillCheckoutForm(data)
    └── verifyOrderCreated()
```

### By Domain

```
steps/
├── auth/
│   ├── LoginSteps.js
│   ├── LogoutSteps.js
│   └── PasswordResetSteps.js
├── user/
│   ├── ProfileSteps.js
│   └── PreferencesSteps.js
└── product/
    ├── SearchSteps.js
    └── PurchaseSteps.js
```

---

## 🔍 Step Code Generation

### UI Step Template (Playwright)

```javascript
class LoginSteps {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('[data-testid="login-email"]');
    this.passwordInput = page.locator('[data-testid="login-password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

  async execute(email, password) {
    // STEP 1: Share steps
    await this.emailInput.fill(email);
    await expect(this.emailInput).toHaveValue(email);
    
    // STEP 2: Enter password
    await this.passwordInput.fill(password);
    await expect(this.passwordInput).toHaveValue(password);
    
    // STEP 3: Submit form
    await this.loginButton.click();
    
    // STEP 4: Verify redirect
    await this.page.waitForURL(/.*dashboard/);
    
    // Return result
    return { success: true, url: this.page.url() };
  }
}

// Usage
const loginSteps = new LoginSteps(page);
const result = await loginSteps.execute('user@example.com', 'Password123!');
```

### API Step Template

```javascript
class UserAPISteps {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async createUser(userData) {
    const response = await this.apiClient.post('/api/users', {
      name: userData.name,
      email: userData.email,
      password: userData.password
    });
    
    if (response.status !== 201) {
      throw new Error(`Failed to create user: ${response.status} ${response.body.message}`);
    }
    
    return { userId: response.body.id, ...response.body };
  }

  async getUserById(userId) {
    const response = await this.apiClient.get(`/api/users/${userId}`);
    
    if (response.status !== 200) {
      throw new Error(`User not found: ${userId}`);
    }
    
    return response.body;
  }

  async updateUser(userId, updates) {
    const response = await this.apiClient.patch(`/api/users/${userId}`, updates);
    
    if (response.status !== 200) {
      throw new Error(`Failed to update user: ${response.status}`);
    }
    
    return response.body;
  }
}
```

---

## 🔄 Step Reusability

### Identify Reusable Steps

```
Not Reusable:
├─ Test-specific setup (specific test IDs, data)
├─ Test-specific assertions (exact values)
└─ Single-use workflows

Highly Reusable:
├─ Navigation steps (go to URL)
├─ Form filling (fill any form field)
├─ Verification steps (verify element visible)
├─ Authentication (login, logout)
├─ CRUD operations (create, read, update, delete)
```

### Parameterization for Reuse

```javascript
// ❌ NOT REUSABLE: Hardcoded values

async fillSpecificEmail() {
  await this.emailInput.fill('john@example.com');
}

async selectSpecificRole() {
  await roleDropdown.selectOption('Admin');
}

// ✅ REUSABLE: Parameters

async fillEmailAddress(email) {
  await this.emailInput.fill(email);
}

async selectRole(roleName) {
  await this.roleDropdown.selectOption(roleName);
}

// Usage in different tests:
await fillEmailAddress('john@example.com');  // Test 1
await fillEmailAddress('jane@example.com');  // Test 2
await fillEmailAddress('admin@example.com'); // Test 3
```

---

## ⚡ Step Performance

### Timing Guidelines

```
Navigation:      ~1-3 seconds
Element Click:   ~100-500ms
Form Fill:       ~100-300ms per field
Assertion:       ~100-500ms
API Call:        ~1-5 seconds (network dependent)
Wait/Poll:       ~0.5-3 seconds
```

### Optimization

```javascript
// ❌ SLOW: Individual waits

await page.waitForURL(/.*dashboard/);
await page.waitForSelector('[data-testid="profile"]');
await page.waitForSelector('[data-testid="settings"]');
await page.waitForSelector('[data-testid="items"]');

// ✅ FAST: Parallel waits

await Promise.all([
  page.waitForURL(/.*dashboard/),
  page.locator('[data-testid="profile"]').waitFor(),
  page.locator('[data-testid="settings"]').waitFor(),
  page.locator('[data-testid="items"]').waitFor()
]);
```

---

## 🚫 Anti-Patterns to Avoid

```
❌ Steps that perform multiple actions
  "Fill form and submit and verify redirect"
  ✅ INSTEAD: Three separate steps

❌ Steps with multiple assertions
  "Verify name AND email AND status"
  ✅ INSTEAD: One assertion per step

❌ Hardcoded waits
  "await page.waitForTimeout(5000)"
  ✅ INSTEAD: await expect(element).toBeVisible()

❌ Non-reusable steps
  "Login as specific user"
  ✅ INSTEAD: Parameterized login step

❌ Implicit dependencies
  Step B assumes Step A ran before
  ✅ INSTEAD: Clear preconditions documented
```

---

## ✅ Success Criteria

Test steps are successfully created when:

✅ Each step performs ONE atomic action  
✅ Each step has ONE primary assertion  
✅ Preconditions clearly documented  
✅ Error handling implemented  
✅ Steps are independently executable  
✅ Steps are parameterized for reuse  
✅ Timing acceptable (< 5 sec per step)  
✅ Timing profile documented  
✅ Stored in logical organization  
✅ Ready for test assembly  

