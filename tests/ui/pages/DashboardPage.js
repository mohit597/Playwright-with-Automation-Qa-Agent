// tests/ui/pages/DashboardPage.js
const BasePage = require('./BasePage');

/**
 * Dashboard page object for InvenTree
 */
class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators
    this.pageTitle = page.locator('h1, [role="heading"]');
    this.mainNav = page.locator('[role="navigation"], nav');
    this.sidebar = page.locator('aside, [role="complementary"]');
    this.logoutButton = page.locator('[data-testid="logout-button"], button:has-text("Logout")');
    this.userMenu = page.locator('[data-testid="user-menu"], button:has-text("Profile")');
    this.searchBox = page.locator('input[placeholder*="Search"], input[type="search"]');
    this.tablesContainer = page.locator('table, [role="table"]');
    this.loadingSpinner = page.locator('[role="progressbar"], .spinner, .loading');
  }

  /**
   * Navigate to dashboard
   */
  async goto() {
    // Try common dashboard URLs
    const urls = ['/dashboard', '/home', '/index'];
    
    for (const url of urls) {
      try {
        await super.goto(url);
        if (await this.isPageLoaded()) {
          return;
        }
      } catch (e) {
        // Continue to next URL
      }
    }
  }

  /**
   * Check if dashboard is loaded
   */
  async isPageLoaded() {
    try {
      const isVisible = await this.pageTitle.isVisible({ timeout: 5000 });
      return isVisible && !(await this.loadingSpinner.isVisible({ timeout: 1000 }).catch(() => false));
    } catch {
      return false;
    }
  }

  /**
   * Get page title
   */
  async getDashboardTitle() {
    return await this.pageTitle.textContent();
  }

  /**
   * Check if user is logged in
   */
  async isUserLoggedIn() {
    return await this.logoutButton.isVisible({ timeout: 5000 }).catch(() => false);
  }

  /**
   * Logout user
   */
  async logout() {
    if (await this.logoutButton.isVisible()) {
      await this.logoutButton.click();
      await this.page.waitForURL(/.*login/);
    }
  }

  /**
   * Click user menu
   */
  async openUserMenu() {
    await this.userMenu.click();
  }

  /**
   * Search for item
   */
  async search(searchTerm) {
    await this.searchBox.fill(searchTerm);
    await this.searchBox.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for page to load completely
   */
  async waitUntilLoaded() {
    await this.loadingSpinner.waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
  }

  /**
   * Get table data
   */
  async getTableRows() {
    const count = await this.tablesContainer.locator('tbody tr').count();
    return count;
  }

  /**
   * Navigate using sidebar menu
   */
  async navigateUsingMenu(menuItem) {
    const menuLocator = this.page.locator(`text=${menuItem}`);
    await menuLocator.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if sidebar is visible
   */
  async isSidebarVisible() {
    return await this.sidebar.isVisible();
  }

  /**
   * Toggle sidebar
   */
  async toggleSidebar() {
    const toggleButton = this.page.locator('button[aria-label*="Toggle"], button[aria-label*="Menu"]');
    if (await toggleButton.isVisible()) {
      await toggleButton.click();
    }
  }
}

module.exports = DashboardPage;
