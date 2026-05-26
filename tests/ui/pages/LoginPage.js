// tests/ui/pages/LoginPage.js
const BasePage = require('./BasePage');

/**
 * Login page object
 */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators
    this.usernameInput = page.locator('[data-testid="username"], input[name="username"]');
    this.passwordInput = page.locator('[data-testid="password"], input[name="password"]');
    this.loginButton = page.locator('button:has-text("Login"), button:has-text("Sign In")');
    this.errorMessage = page.locator('[role="alert"], .error-message, .alert-danger');
    this.rememberMeCheckbox = page.locator('input[type="checkbox"]');
    this.forgotPasswordLink = page.locator('a:has-text("Forgot Password")');
  }

  /**
   * Navigate to login page
   */
  async goto() {
    await super.goto('/login');
  }

  /**
   * Login with credentials
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    
    // Wait for navigation after login
    try {
      await this.page.waitForURL(/.*(?!login)/, { timeout: 10000 });
    } catch (e) {
      // Navigation might not happen if login fails
    }
  }

  /**
   * Get error message text
   */
  async getErrorMessage() {
    const isVisible = await this.errorMessage.isVisible();
    if (isVisible) {
      return await this.errorMessage.textContent();
    }
    return null;
  }

  /**
   * Check if error message is displayed
   */
  async isErrorDisplayed() {
    return await this.errorMessage.isVisible();
  }

  /**
   * Check if login button is enabled
   */
  async isLoginButtonEnabled() {
    return await this.loginButton.isEnabled();
  }

  /**
   * Check if username field is required
   */
  async isUsernameRequired() {
    return await this.usernameInput.evaluate(el => el.required);
  }

  /**
   * Check if password field is required
   */
  async isPasswordRequired() {
    return await this.passwordInput.evaluate(el => el.required);
  }

  /**
   * Toggle remember me checkbox
   */
  async toggleRememberMe() {
    await this.rememberMeCheckbox.check();
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Check if page is loaded
   */
  async isLoginPageLoaded() {
    return await this.usernameInput.isVisible() && 
           await this.passwordInput.isVisible() && 
           await this.loginButton.isVisible();
  }
}

module.exports = LoginPage;
