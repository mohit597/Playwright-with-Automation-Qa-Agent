// tests/ui/pages/BasePage.js
/**
 * Base page class containing common page functionality
 */
class BasePage {
  constructor(page) {
    this.page = page;
    this.baseURL = process.env.BASE_URL || 'https://demo.inventree.org/';
  }

  /**
   * Navigate to a specific path
   */
  async goto(path = '/') {
    await this.page.goto(`${this.baseURL}${path}`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get text content of an element
   */
  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector, timeout = 30000) {
    return await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Click an element
   */
  async click(selector) {
    await this.page.locator(selector).click();
  }

  /**
   * Fill input field
   */
  async fill(selector, text) {
    await this.page.locator(selector).fill(text);
  }

  /**
   * Get current URL
   */
  async getCurrentURL() {
    return this.page.url();
  }

  /**
   * Reload page
   */
  async reload() {
    await this.page.reload();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Get page title
   */
  async getTitle() {
    return await this.page.title();
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if element exists
   */
  async elementExists(selector) {
    const count = await this.page.locator(selector).count();
    return count > 0;
  }

  /**
   * Get count of elements
   */
  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }

  /**
   * Scroll to element
   */
  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Clear all cookies
   */
  async clearCookies() {
    await this.page.context().clearCookies();
  }

  /**
   * Get local storage value
   */
  async getLocalStorage(key) {
    return await this.page.evaluate((storageKey) => {
      return localStorage.getItem(storageKey);
    }, key);
  }

  /**
   * Set local storage value
   */
  async setLocalStorage(key, value) {
    await this.page.evaluate(([storageKey, storageValue]) => {
      localStorage.setItem(storageKey, storageValue);
    }, [key, value]);
  }
}

module.exports = BasePage;
