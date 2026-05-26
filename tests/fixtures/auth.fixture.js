// tests/fixtures/auth.fixture.js
const { test: baseTest } = require('@playwright/test');
require('dotenv').config();

/**
 * Extended test fixture providing authenticated page
 */
const test = baseTest.extend({
  authenticatedPage: async ({ page }, use) => {
    // Navigate to login page
    await page.goto('/login');
    
    // Perform login
    await page.locator('[data-testid="username"]').fill(process.env.USERNAME || 'admin');
    await page.locator('[data-testid="password"]').fill(process.env.PASSWORD || 'demo');
    await page.locator('button:has-text("Login")').click();
    
    // Wait for dashboard to load
    await page.waitForURL(/.*dashboard|.*home/);
    await page.waitForLoadState('networkidle');
    
    // Provide page to test
    await use(page);
    
    // Cleanup - logout
    try {
      await page.locator('[data-testid="logout-button"]').click();
    } catch (e) {
      // Logout might not always be available
    }
  },
});

module.exports = { test };
