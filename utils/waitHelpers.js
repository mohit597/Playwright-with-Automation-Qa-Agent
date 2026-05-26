// utils/waitHelpers.js
/**
 * Utility functions for common wait and assertion patterns
 */

const { expect } = require('@playwright/test');

/**
 * Wait for element to be visible and click
 */
const waitAndClick = async (page, selector, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await element.waitFor({ state: 'visible', timeout });
  await element.click();
};

/**
 * Wait for element and fill with text
 */
const waitAndFill = async (page, selector, text, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await element.waitFor({ state: 'visible', timeout });
  await element.fill(text);
};

/**
 * Wait for element and get text
 */
const waitAndGetText = async (page, selector, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await element.waitFor({ state: 'visible', timeout });
  return await element.textContent();
};

/**
 * Wait for navigation and URL change
 */
const waitForNavigation = async (page, action, urlPattern = null) => {
  const navigationPromise = page.waitForNavigation();

  if (action) {
    await action();
  }

  await navigationPromise;

  if (urlPattern) {
    expect(page).toHaveURL(urlPattern);
  }
};

/**
 * Wait for element count to match
 */
const waitForElementCount = async (page, selector, expectedCount, options = {}) => {
  const timeout = options.timeout || 30000;
  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    const count = await page.locator(selector).count();
    if (count === expectedCount) {
      return count;
    }
    await page.waitForTimeout(100);
  }

  throw new Error(`Expected ${expectedCount} elements, but found ${await page.locator(selector).count()}`);
};

/**
 * Wait for element to have specific text
 */
const waitForElementText = async (page, selector, text, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await expect(element).toContainText(text, { timeout });
};

/**
 * Wait for element to be enabled
 */
const waitForElementEnabled = async (page, selector, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await expect(element).toBeEnabled({ timeout });
};

/**
 * Wait for element to be disabled
 */
const waitForElementDisabled = async (page, selector, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await expect(element).toBeDisabled({ timeout });
};

/**
 * Wait for element to be hidden
 */
const waitForElementHidden = async (page, selector, options = {}) => {
  const timeout = options.timeout || 30000;
  const element = page.locator(selector);

  await element.waitFor({ state: 'hidden', timeout });
};

/**
 * Wait for loading spinner to disappear
 */
const waitForLoadingComplete = async (page, options = {}) => {
  const timeout = options.timeout || 30000;
  const selectors = [
    '[role="progressbar"]',
    '.spinner',
    '.loading',
    '[class*="skeleton"]',
    '[data-testid="loading"]',
  ];

  for (const selector of selectors) {
    try {
      const element = page.locator(selector);
      const isVisible = await element.isVisible().catch(() => false);

      if (isVisible) {
        await element.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
      }
    } catch (e) {
      // Continue if element not found
    }
  }
};

/**
 * Wait for page to be ready
 */
const waitForPageReady = async (page, options = {}) => {
  const loadState = options.loadState || 'networkidle';
  const timeout = options.timeout || 30000;

  try {
    await page.waitForLoadState(loadState, { timeout });
  } catch (e) {
    // Continue even if timeout
  }

  // Also wait for loading spinner to disappear
  await waitForLoadingComplete(page, { timeout: 5000 }).catch(() => {});
};

/**
 * Wait for API response
 */
const waitForAPIResponse = async (page, urlPattern, options = {}) => {
  const timeout = options.timeout || 30000;

  return page.waitForResponse(
    (response) => response.url().match(urlPattern) && response.status() === 200,
    { timeout },
  );
};

/**
 * Assert element is visible
 */
const assertVisible = async (page, selector) => {
  await expect(page.locator(selector)).toBeVisible();
};

/**
 * Assert element is not visible
 */
const assertNotVisible = async (page, selector) => {
  await expect(page.locator(selector)).not.toBeVisible();
};

/**
 * Assert element contains text
 */
const assertContainsText = async (page, selector, text) => {
  await expect(page.locator(selector)).toContainText(text);
};

/**
 * Assert element has value
 */
const assertHasValue = async (page, selector, value) => {
  await expect(page.locator(selector)).toHaveValue(value);
};

/**
 * Assert element is enabled
 */
const assertEnabled = async (page, selector) => {
  await expect(page.locator(selector)).toBeEnabled();
};

/**
 * Assert element is disabled
 */
const assertDisabled = async (page, selector) => {
  await expect(page.locator(selector)).toBeDisabled();
};

/**
 * Assert page URL matches pattern
 */
const assertURL = async (page, pattern) => {
  await expect(page).toHaveURL(pattern);
};

/**
 * Assert element count
 */
const assertElementCount = async (page, selector, expectedCount) => {
  const count = await page.locator(selector).count();
  expect(count).toBe(expectedCount);
};

/**
 * Take screenshot with timestamp
 */
const takeScreenshot = async (page, name, options = {}) => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `${name}-${timestamp}.png`;
  const path = options.path ? `${options.path}/${filename}` : `screenshots/${filename}`;

  await page.screenshot({ path });
  return path;
};

module.exports = {
  waitAndClick,
  waitAndFill,
  waitAndGetText,
  waitForNavigation,
  waitForElementCount,
  waitForElementText,
  waitForElementEnabled,
  waitForElementDisabled,
  waitForElementHidden,
  waitForLoadingComplete,
  waitForPageReady,
  waitForAPIResponse,
  assertVisible,
  assertNotVisible,
  assertContainsText,
  assertHasValue,
  assertEnabled,
  assertDisabled,
  assertURL,
  assertElementCount,
  takeScreenshot,
};
