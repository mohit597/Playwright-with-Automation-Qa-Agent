// tests/ui/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const DashboardPage = require('./pages/DashboardPage');
require('dotenv').config();

test.describe('@regression Login Feature', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.goto();
  });

  test('@smoke @critical should login with valid credentials', async ({ page }) => {
    // Arrange
    const username = process.env.USERNAME || 'admin';
    const password = process.env.PASSWORD || 'demo';

    // Act
    await loginPage.login(username, password);
    await dashboardPage.waitUntilLoaded();

    // Assert
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);
  });



  test('@smoke should logout successfully', async ({ page }) => {
    // Arrange
    const username = process.env.USERNAME || 'admin';
    const password = process.env.PASSWORD || 'demo';

    // Act - Login
    await loginPage.login(username, password);
    await dashboardPage.waitUntilLoaded();

    // Verify logged in
    let isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);

    // Act - Logout
    await dashboardPage.logout();

    // Assert - Back to login page
    expect(page.url()).toContain('login');
  });
});
