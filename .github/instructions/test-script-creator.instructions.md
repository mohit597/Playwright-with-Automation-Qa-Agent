# Test Script Creator - Code Generation & Assembly

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 7 UI, Stage 7 API)  
**Priority**: High  
**Status**: Active

---

## 🎯 Purpose

This instruction file defines how to generate executable test scripts from validated test class definitions, organizing them into maintainable, executable test suites using Playwright (UI) or HTTP clients (API).

---

## 📦 Test Script Structure

### Directory Organization

```
tests/
├── ui/
│   ├── [feature].[spec].js
│   ├── pageObjects/
│   │   ├── [PageName].js
│   │   └── ...
│   └── fixtures/
│       ├── testData.js
│       └── ...
├── api/
│   ├── [feature].[spec].js
│   ├── helpers/
│   │   ├── apiClient.js
│   │   └── ...
│   └── fixtures/
│       ├── payloads.js
│       └── ...
└── utils/
    ├── helpers.js
    ├── wait.js
    └── ...
```

### Naming Convention

```
test/ui/login.spec.js              (Feature-based)
test/ui/user-management.spec.js    (Kebab-case)
test/api/user-api.spec.js          (API tests)

NOT:
test/ui/Test1.js                   (❌ Generic)
test/ui/test_login_v2.js          (❌ Confusing naming)
```

---

## 🔧 UI Test Script Generation

### Playwright Test Template

```javascript
/**
 * Test: [Feature Name]
 * Description: [Feature Description]
 * Created: [Date]
 * Last Modified: [Date]
 * Status: [Active/Archived]
 * Tags: [@smoke, @regression, @critical]
 * Priority: [critical|high|medium|low]
 * TestType: UI
 * Browser: [chromium|firefox|webkit|all]
 */

import { test, expect } from '@playwright/test';
import { LoginPage } from './pageObjects/LoginPage';
import { DashboardPage } from './pageObjects/DashboardPage';

test.describe('Login Feature', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    // Setup preconditions
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
  });

  test.afterEach(async ({ page }) => {
    // Cleanup
    await page.close();
  });

  test('[CRITICAL] Login with valid credentials', async ({ page }) => {
    // Arrange
    const testEmail = 'user@example.com';
    const testPassword = 'ValidPass123!';

    // Act
    await loginPage.fillEmail(testEmail);
    await loginPage.fillPassword(testPassword);
    await loginPage.clickLogin();

    // Assert
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(loginPage.successMessage).toBeVisible();
  });

  test('[HIGH] Login with invalid password', async ({ page }) => {
    // Arrange
    const testEmail = 'user@example.com';
    const invalidPassword = 'WrongPass123!';

    // Act
    await loginPage.fillEmail(testEmail);
    await loginPage.fillPassword(invalidPassword);
    await loginPage.clickLogin();

    // Assert
    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });

  test('[CRITICAL] Logout button functionality', async ({ page }) => {
    // Arrange: Login first
    await loginPage.login('user@example.com', 'ValidPass123!');
    await expect(page).toHaveURL(/.*dashboard/);

    // Act
    await dashboardPage.clickLogout();

    // Assert
    await expect(page).toHaveURL(/.*login/);
  });
});
```

### Key Sections

```javascript
// 1. IMPORTS
import { test, expect } from '@playwright/test';
import { PageObject } from './pageObjects/PageObject';

// 2. DESCRIBE BLOCK
test.describe('Feature Name', () => {
  // 3. HOOKS
  test.beforeEach(async ({ page }) => { /* setup */ });
  test.afterEach(async ({ page }) => { /* cleanup */ });

  // 4. INDIVIDUAL TESTS
  test('Test name', async ({ page }) => {
    // Arrange
    const data = setupTestData();
    
    // Act
    await action();
    
    // Assert
    await expect(assertion).toBe(expected);
  });
});
```

---

## 🌐 API Test Script Generation

### API Test Template

```javascript
/**
 * Test: [API Feature Name]
 * Description: [API Description]
 * Created: [Date]
 * Last Modified: [Date]
 * Status: [Active/Archived]
 * Tags: [@smoke, @regression, @api]
 * Priority: [critical|high|medium|low]
 * TestType: API
 * Endpoints: [/api/users, /api/auth]
 */

import { expect } from '@playwright/test';
import { APIClient } from './helpers/APIClient';
import { PayloadFactory } from './fixtures/PayloadFactory';

describe('User API Tests', () => {
  let apiClient;
  let authToken;

  beforeAll(async () => {
    // Setup: Initialize API client
    apiClient = new APIClient(process.env.API_BASE_URL);
    authToken = await apiClient.authenticate({
      email: 'admin@example.com',
      password: process.env.ADMIN_PASSWORD
    });
  });

  test('[CRITICAL] POST /api/users - Create new user', async () => {
    // Arrange
    const payload = PayloadFactory.createValidUserPayload();
    const headers = { Authorization: `Bearer ${authToken}` };

    // Act
    const response = await apiClient.post('/api/users', payload, headers);

    // Assert
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.email).toBe(payload.email);
  });

  test('[HIGH] GET /api/users/:id - Retrieve user by ID', async () => {
    // Arrange
    const userId = '12345';
    const headers = { Authorization: `Bearer ${authToken}` };

    // Act
    const response = await apiClient.get(`/api/users/${userId}`, headers);

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.id).toBe(userId);
    expect(response.body).toHaveProperty('email');
  });

  test('[CRITICAL] PATCH /api/users/:id - Update user', async () => {
    // Arrange
    const userId = '12345';
    const updatePayload = { name: 'Updated Name' };
    const headers = { Authorization: `Bearer ${authToken}` };

    // Act
    const response = await apiClient.patch(
      `/api/users/${userId}`,
      updatePayload,
      headers
    );

    // Assert
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Updated Name');
  });

  test('[HIGH] DELETE /api/users/:id - Delete user', async () => {
    // Arrange
    const userId = '12345';
    const headers = { Authorization: `Bearer ${authToken}` };

    // Act
    const response = await apiClient.delete(`/api/users/${userId}`, headers);

    // Assert
    expect(response.status).toBe(204);
  });
});
```

---

## 🏗️ Test Class Integration

### Importing Test Classes

```javascript
import LoginTestClass from './testClasses/LoginTestClass';
import { LoginHelper } from './testClasses/LoginTestClass';

test.describe('Login Feature', () => {
  test.beforeEach(async ({ page }) => {
    this.loginTests = new LoginTestClass(page);
  });

  // Use methods from test class
  test('Valid login', async () => {
    const result = await this.loginTests.testValidLogin({
      email: 'user@example.com',
      password: 'ValidPass123!'
    });
    
    expect(result.success).toBe(true);
  });
});
```

### Test Method Mapping

```
TestClass Methods → Test Script Tests
├─ testMethodName() 
│  └─ test('Test description', async () => { 
│     await testMethodName(); 
│  })
├─ helperMethod() 
│  └─ Used internally within tests
└─ cleanupMethod() 
   └─ Called in afterEach hook
```

---

## 📊 Test Configuration

### Playwright Config Integration

```javascript
// playwright.config.js
export default {
  testDir: './tests/ui',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results.json' }],
    ['junit', { outputFile: 'junit-results.xml' }]
  ],
  use: {
    baseURL: 'http://localhost:8000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
};
```

### ENV Configuration

```
.env.test
# Must not commit secrets!
API_BASE_URL=http://localhost:3000/api
TEST_USER=testuser@example.com
TEST_PASSWORD=SecurePassword123!
CI=false
```

---

## 🔄 Parameterized Tests

### Data-Driven Testing

```javascript
// ❌ ANTI-PATTERN: Duplicate tests for different data

test('Login with user1@example.com', async () => { /* ... */ });
test('Login with user2@example.com', async () => { /* ... */ });
test('Login with user3@example.com', async () => { /* ... */ });

// ✅ CORRECT: Data-driven parameterization

const testCases = [
  { email: 'user1@example.com', password: 'Pass123!' },
  { email: 'user2@example.com', password: 'Pass456!' },
  { email: 'user3@example.com', password: 'Pass789!' }
];

testCases.forEach(({ email, password }) => {
  test(`Login with ${email}`, async ({ page }) => {
    await loginPage.login(email, password);
    await expect(page).toHaveURL(/.*dashboard/);
  });
});
```

---

## 🎯 Test Execution Scenarios

### Filter by Tags

```bash
# Run smoke tests only
npx playwright test --grep @smoke

# Run all except performance tests
npx playwright test --grep-invert @performance

# Run critical tests
npx playwright test --grep @critical
```

### Run Specific Test File

```bash
npx playwright test tests/ui/login.spec.js
npx playwright test tests/api/user-api.spec.js
```

### Run in Debug Mode

```bash
npx playwright test tests/ui/login.spec.js --debug
npx playwright test tests/ui/login.spec.js --headed
npx playwright test tests/ui/login.spec.js --workers=1
```

---

## 📈 Test Script Quality

### Checklist

```
✓ Descriptive test names (not "test1", "test2")
✓ Arrange-Act-Assert pattern used
✓ One assertion focus per test (avoid too many asserts)
✓ Proper error messages in assertions
✓ No hardcoded waits (use proper wait conditions)
✓ Proper cleanup in afterEach hooks
✓ Test data isolated from tests (fixtures/payloads)
✓ No test interdependencies (tests can run in any order)
✓ Proper tagging for categorization
✓ Comments for complex logic
```

### Anti-Patterns to Avoid

```javascript
// ❌ Generic test names
test('test1', async () => { /* ... */ });
test('test login page', async () => { /* ... */ });

// ✅ Specific test names
test('[CRITICAL] Login with valid credentials', async () => { /* ... */ });
test('[HIGH] Display error on invalid password', async () => { /* ... */ });

// ❌ Hardcoded waits
await page.waitForTimeout(5000);  // Magic number!

// ✅ Proper conditionals
await expect(page.locator('.success-message')).toBeVisible({ timeout: 5000 });

// ❌ Multiple assertions mixed
expect(userExists).toBe(true);
expect(userEmail).toBe('user@example.com');
expect(userRole).toBe('admin');
expect(userStatus).toBe('active');

// ✅ Focused assertion
expect(userEmail).toBe('user@example.com');  // Single assertion per test
```

---

## 🚫 Halt Conditions

Halt script generation if:

1. ❌ Test class is incomplete or invalid
2. ❌ Page objects are missing or corrupted
3. ❌ Test data fixtures are not available
4. ❌ API endpoint specifications are missing
5. ❌ Required helpers/utilities are not found
6. ❌ Syntax errors detected in generated code

**On Halt**: Report specific error, list missing dependencies, request corrections.

---

## ✅ Success Criteria

Test scripts are successfully generated when:

✅ All test methods convert to executable tests  
✅ All imports resolve correctly  
✅ Syntax is valid JavaScript  
✅ Test runs without import errors  
✅ Proper tagging applied  
✅ Configuration applied correctly  
✅ Test data isolation verified  
✅ Cleanup hooks present  
✅ Ready for execution  

