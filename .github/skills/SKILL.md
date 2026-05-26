# Playwright Testing Best Practices & Skills

## Overview

This skill document contains tested best practices for creating robust, maintainable Playwright tests in JavaScript.

## Core Principles

### 1. Locator Selection Strategy

**Order of preference:**
1. `data-testid` attributes (most reliable)
2. `aria-label` and semantic ARIA attributes
3. CSS selectors (class-based is more stable than id)
4. Role-based locators: `page.getByRole('button', { name: 'Submit' })`
5. XPath (only when absolutely necessary)

**Example:**
```javascript
// GOOD
const submitButton = page.getByRole('button', { name: 'Submit' });
const usernameField = page.locator('[data-testid="username"]');

// AVOID
const button = page.locator('body > div > form > button:last-child');
```

### 2. Waiting Strategies

**Use Playwright's automatic waiting - don't add explicit waits:**

```javascript
// GOOD - Playwright waits automatically
await page.locator('text=Login').click();
await expect(page).toHaveURL('/dashboard');

// BAD - Explicit sleep
await page.waitForTimeout(5000);
```

**For network requests:**
```javascript
// Wait for API response
await Promise.all([
  page.waitForResponse(response => response.url().includes('/api/users') && response.status() === 200),
  page.click('text=Load Users')
]);
```

### 3. Assertions Pattern

**Use page assertions for reliability:**

```javascript
// GOOD
await expect(page).toHaveURL(/.*dashboard/);
await expect(page.locator('h1')).toContainText('Welcome');
await expect(page.locator('[role="alert"]')).toBeVisible();

// Soft assertions for multiple checks
await expect.soft(page.locator('button')).toBeEnabled();
await expect.soft(page.locator('input')).toHaveValue('expected');
```

### 4. Page Object Model (POM)

**Structure for maintainability:**

```javascript
// pages/loginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = '/login';

    // Locators
    this.usernameInput = page.locator('[data-testid="username"]');
    this.passwordInput = page.locator('[data-testid="password"]');
    this.loginButton = page.getByRole('button', { name: /Sign In|Login/ });
    this.errorMessage = page.locator('[role="alert"]');
  }

  async goto() {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isErrorDisplayed() {
    return await this.errorMessage.isVisible();
  }
}

module.exports = LoginPage;
```

### 5. Test Fixtures

**Create reusable fixtures for common setups:**

```javascript
// tests/fixtures/authenticatedUser.js
const { test: baseTest } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

const test = baseTest.extend({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('admin', 'password');

    // Make page available to test
    await use(page);

    // Cleanup after test
    await page.close();
  }
});

module.exports = { test };
```

**Usage:**
```javascript
const { test, expect } = require('./fixtures/authenticatedUser');

test('should display user dashboard', async ({ authenticatedPage }) => {
  await expect(authenticatedPage).toHaveURL('/dashboard');
});
```

### 6. Error Handling & Debugging

**Meaningful error messages:**

```javascript
// GOOD
await expect(page.locator('.error')).toBeVisible({
  timeout: 5000
}).catch(async () => {
  throw new Error(`Error message not shown. Page content: ${await page.textContent()}`);
});

// GOOD - Custom message
await expect(users.length).toBeGreaterThan(0, 'Expected at least one user to be loaded');
```

### 7. API Testing Pattern

```javascript
// tests/api/users.api.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Users API', () => {
  const API_BASE = 'https://demo.inventree.org/api';

  test.use({
    extraHTTPHeaders: {
      'Authorization': `Token ${process.env.API_TOKEN}`
    }
  });

  test('@smoke should get users list', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users`);

    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data).toHaveProperty('results');
    expect(Array.isArray(data.results)).toBe(true);
  });

  test('@smoke should create user with valid data', async ({ request }) => {
    const newUser = {
      username: `user_${Date.now()}`,
      email: `test${Date.now()}@example.com`,
      password: 'TestPassword123!'
    };

    const response = await request.post(`${API_BASE}/users`, {
      data: newUser
    });

    expect(response.status()).toBe(201);
    const user = await response.json();
    expect(user.username).toBe(newUser.username);
  });

  test('should return 400 for invalid user data', async ({ request }) => {
    const response = await request.post(`${API_BASE}/users`, {
      data: { username: '' }
    });

    expect(response.status()).toBe(400);
  });
});
```

### 8. Test Organization & Tagging

```javascript
// Organize related tests
test.describe('@regression User Authentication', () => {
  test('@smoke @critical should login successfully', async ({ page }) => {
    // Test implementation
  });

  test('@smoke should show error for invalid credentials', async ({ page }) => {
    // Test implementation
  });

  test('@ui should remember username', async ({ page }) => {
    // Test implementation
  });
});
```

### 9. Handling Dynamic Content

```javascript
// GOOD - Handle dynamic elements
const items = page.locator('[data-testid="item"]');
const count = await items.count();

// Iterate safely
for (let i = 0; i < count; i++) {
  const item = items.nth(i);
  await expect(item).toContainText(/expected/);
}

// GOOD - Handle animations
const button = page.locator('button.animated');
await button.click();
await page.waitForFunction(() => document.body.classList.contains('loaded'));
```

### 10. Performance & Optimization

```javascript
// Parallel execution with proper isolation
test.describe.parallel('Independent Tests', () => {
  test('test 1', async ({ page }) => { /* ... */ });
  test('test 2', async ({ page }) => { /* ... */ });
});

// Sequential execution when needed
test.describe.serial('Dependent Tests', () => {
  let userId;

  test('create user', async ({ request }) => {
    const res = await request.post('/api/users', { data: { name: 'Test' } });
    userId = (await res.json()).id;
  });

  test('fetch created user', async ({ request }) => {
    const res = await request.get(`/api/users/${userId}`);
    expect(res.status()).toBe(200);
  });
});
```

### 11. Screenshot & Video Capture

```javascript
// Automatic on-failure capture (configured in playwright.config.js)
// For manual capture:

await page.screenshot({ path: 'screenshots/dashboard.png' });

// Capture specific element
await page.locator('header').screenshot({ path: 'screenshots/header.png' });

// Video configured in config - retain on failure
```

### 12. Configuration Best Practices

```javascript
// playwright.config.js structure
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 4,

  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results.json' }],
    ['junit', { outputFile: 'junit-results.xml' }],
  ],

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
```

## Common Patterns & Solutions

### Pattern 1: Login Flow with Reusable Fixture
See section 5 above.

### Pattern 2: Data-Driven Tests

```javascript
const testData = [
  { username: 'admin', password: 'admin123', shouldSucceed: true },
  { username: 'admin', password: 'wrong', shouldSucceed: false },
  { username: '', password: 'password', shouldSucceed: false },
];

for (const data of testData) {
  test(`login with ${data.username}`, async ({ page }) => {
    await page.fill('[data-testid="username"]', data.username);
    await page.fill('[data-testid="password"]', data.password);
    await page.click('button:has-text("Login")');

    if (data.shouldSucceed) {
      await expect(page).toHaveURL(/dashboard/);
    } else {
      await expect(page.locator('[role="alert"]')).toBeVisible();
    }
  });
}
```

### Pattern 3: Handling Multiple Tabs

```javascript
const [popup] = await Promise.all([
  context.waitForEvent('page'),
  page.click('a[target="_blank"]')
]);
await popup.close();
```

### Pattern 4: Testing File Uploads

```javascript
await page.locator('input[type="file"]').setInputFiles('path/to/file.csv');
await page.click('text=Upload');
await expect(page.locator('text=File uploaded')).toBeVisible();
```

### Pattern 5: Testing Modal Dialogs

```javascript
// Accept dialog
page.once('dialog', dialog => dialog.accept());
await page.click('text=Delete Item');

// Verify confirmation message
await expect(page.locator('.success-message')).toContainText('Item deleted');
```

## Anti-Patterns to Avoid

1. **Hard-coded waits**: `await page.waitForTimeout(5000)` ❌
2. **Test interdependencies**: Tests should be independent ❌
3. **Over-specific selectors**: `body > div:nth-child(2) > form > button` ❌
4. **Ignoring errors**: Run with `--forbidOnly` in CI ❌
5. **Missing cleanup**: Always clean up resources in fixtures ❌
6. **Complex nested locators**: Extract to page objects ❌

## Troubleshooting

### Flaky Tests
- Use proper waits instead of timeouts
- Check for race conditions
- Verify element stability before interaction
- Use `waitForLoadState()`

### Timeout Issues
- Increase timeout only in interactive/slow tests
- Use responsive selectors
- Check network conditions

### Authentication Issues
- Store credentials securely in env variables
- Implement proper fixtures for auth setup
- Use browser context isolation

## Running Tests Effectively

```bash
# Development - headed mode with single browser
npm run test:ui -- --headed --project=chromium

# CI - all browsers, headless
npm test

# Debugging specific test
npx playwright test tests/ui/login.spec.js --debug

# Generate test code
npm run codegen
```

## Additional Resources

- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Tests](https://playwright.dev/docs/debug)
- [Test Reports](https://playwright.dev/docs/test-reporters)
- [Configuration Guide](https://playwright.dev/docs/test-configuration)
