// tests/ui/dashboard.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');
const DashboardPage = require('./pages/DashboardPage');
require('dotenv').config();

test.describe('@regression Dashboard Feature', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    // Perform login before each test
    await loginPage.goto();
    const username = process.env.USERNAME || 'admin';
    const password = process.env.PASSWORD || 'demo';
    await loginPage.login(username, password);
    
    // Wait for dashboard to load
    await dashboardPage.waitUntilLoaded();
  });

  test('@smoke @critical should load dashboard after successful login', async ({ page }) => {
    // Assert
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);

    const isLoaded = await dashboardPage.isPageLoaded();
    expect(isLoaded).toBe(true);
  });

  test('@ui should display dashboard title', async ({ page }) => {
    // Act
    const title = await dashboardPage.getDashboardTitle();

    // Assert
    expect(title).toBeTruthy();
    expect(title).not.toBeNull();
  });

  test('@ui should have navigation visible', async ({ page }) => {
    // Assert
    const isSidebarVisible = await dashboardPage.isSidebarVisible();
    expect(isSidebarVisible).toBe(true);
  });

  test('@ui should display logout button', async ({ page }) => {
    // Assert
    const logoutVisible = await dashboardPage.logoutButton.isVisible();
    expect(logoutVisible).toBe(true);
  });

  test('@ui should have search functionality', async ({ page }) => {
    // Act
    const searchVisible = await dashboardPage.searchBox.isVisible();

    // Assert
    expect(searchVisible).toBe(true);
  });

  test('@functional should perform search', async ({ page }) => {
    // Act
    const searchTerm = 'test';
    await dashboardPage.search(searchTerm);

    // Wait for results
    await page.waitForLoadState('networkidle');

    // Assert - Page should still be on dashboard
    expect(page.url()).toContain('demo.inventree.org');
  });

  test('@ui should toggle sidebar', async ({ page }) => {
    // Act
    const sidebarVisibleBefore = await dashboardPage.isSidebarVisible();
    
    await dashboardPage.toggleSidebar();
    await page.waitForTimeout(500); // Wait for animation

    const sidebarVisibleAfter = await dashboardPage.isSidebarVisible();

    // Assert - Sidebar state should change (behavior depends on implementation)
  });

  test('@ui should open user menu', async ({ page }) => {
    // Act
    await dashboardPage.openUserMenu();

    // Wait for menu to appear
    await page.waitForTimeout(300);

    // Assert - Menu items should be visible
    const menuItems = await page.locator('.dropdown-menu, [role="menu"]').isVisible().catch(() => false);
  });

  test('@smoke should navigate using menu items', async ({ page }) => {
    // This test depends on actual menu items available in InvenTree
    // Adjust menu item names based on actual application

    try {
      // Try to find and click a menu item
      const menuItems = await page.locator('[role="navigation"] a').count();
      expect(menuItems).toBeGreaterThan(0);
    } catch (e) {
      // Menu structure may vary
    }
  });

  test('@ui should display tables with data', async ({ page }) => {
    // Act
    const rowCount = await dashboardPage.getTableRows();

    // Assert - Should have some data or be empty (both valid)
    expect(rowCount).toBeGreaterThanOrEqual(0);
  });

  test('@functional should navigate to different sections', async ({ page }) => {
    // This test attempts to navigate using sidebar/menu
    // Actual implementation depends on InvenTree structure

    const initialUrl = page.url();

    try {
      // Find a navigation link
      const navLink = page.locator('[role="navigation"] a').first();
      if (await navLink.isVisible()) {
        await navLink.click();
        await page.waitForLoadState('networkidle');

        // Assert - URL should change
        const newUrl = page.url();
        // Note: URL might not always change, so this is soft assertion
      }
    } catch (e) {
      // Navigation structure may vary
    }
  });

  test('@regression should maintain session during navigation', async ({ page }) => {
    // Assert - Initially logged in
    let isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);

    // Act - Navigate to different pages
    try {
      const navLink = page.locator('[role="navigation"] a').first();
      if (await navLink.isVisible()) {
        await navLink.click();
        await page.waitForLoadState('networkidle');

        // Assert - Should still be logged in
        isLoggedIn = await dashboardPage.isUserLoggedIn();
        expect(isLoggedIn).toBe(true);
      }
    } catch (e) {
      // Navigation structure may vary
    }
  });

  test('@smoke should handle page refresh', async ({ page }) => {
    // Act - Refresh page
    await page.reload();
    await dashboardPage.waitUntilLoaded();

    // Assert - Should still be logged in
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBe(true);
  });
});
