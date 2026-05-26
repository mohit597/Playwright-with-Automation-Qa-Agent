// config/testConfig.js
/**
 * Global test configuration and constants
 */

require('dotenv').config();

const config = {
  // Application URLs
  baseURL: process.env.BASE_URL || 'https://demo.inventree.org/',
  apiBaseURL: process.env.API_BASE_URL || 'https://demo.inventree.org/api/',

  // Authentication
  defaultUser: {
    username: process.env.USERNAME || 'admin',
    password: process.env.PASSWORD || 'demo',
  },

  apiToken: process.env.API_TOKEN || '',

  // Timeouts (in milliseconds)
  timeouts: {
    default: 30000,
    short: 5000,
    long: 60000,
    networkIdle: 30000,
  },

  // Test settings
  test: {
    debug: process.env.DEBUG === 'true',
    headless: process.env.HEADLESS !== 'false',
    slowMo: process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0,
    screenshot: process.env.SCREENSHOT_ON_FAILURE !== 'false',
    video: process.env.VIDEO_ON_FAILURE !== 'false',
  },

  // Browser settings
  browser: {
    type: process.env.BROWSER || 'chromium',
    viewport: {
      width: parseInt(process.env.VIEWPORT_WIDTH || 1280),
      height: parseInt(process.env.VIEWPORT_HEIGHT || 720),
    },
  },

  // Report settings
  reports: {
    path: process.env.REPORT_PATH || './playwright-report',
    screenshotPath: './test-results/screenshots',
    videoPath: './test-results/videos',
  },

  // CI/CD settings
  ci: {
    enabled: process.env.CI === 'true',
    workers: parseInt(process.env.PARALLEL_WORKERS || 4),
    retries: parseInt(process.env.RETRIES || 0),
  },

  // Test data
  testData: {
    // Sample valid credentials
    validUser: {
      username: 'admin',
      password: 'demo',
    },

    // Sample invalid credentials for error testing
    invalidUser: {
      username: 'invaliduser',
      password: 'wrongpassword',
    },

    // Sample empty values for validation testing
    emptyValues: {
      username: '',
      password: '',
      email: '',
    },

    // Sample special characters for input validation
    specialCharacters: {
      username: 'test@#$%^&*()',
      password: '!@#$%^&*()[]{}',
      email: 'test+tag@example.com',
    },

    // Sample long strings for field length validation
    longString: 'a'.repeat(1000),
    veryLongString: 'a'.repeat(10000),
  },

  // API endpoints
  endpoints: {
    users: '/users/',
    parts: '/parts/',
    stock: '/stock/',
    categories: '/part/category/',
    locations: '/stock/location/',
  },

  // Expected HTTP status codes
  httpStatus: {
    ok: 200,
    created: 201,
    accepted: 202,
    badRequest: 400,
    unauthorized: 401,
    forbidden: 403,
    notFound: 404,
    internalError: 500,
  },

  // Test tags
  tags: {
    smoke: '@smoke',
    regression: '@regression',
    critical: '@critical',
    ui: '@ui',
    api: '@api',
    functional: '@functional',
    performance: '@performance',
    slow: '@slow',
  },

  // Selectors (common)
  selectors: {
    usernameInput: '[data-testid="username"], input[name="username"]',
    passwordInput: '[data-testid="password"], input[name="password"]',
    loginButton: 'button:has-text("Login"), button:has-text("Sign In")',
    logoutButton: '[data-testid="logout-button"], button:has-text("Logout")',
    errorAlert: '[role="alert"], .error-message, .alert-danger',
  },

  // Wait conditions
  waitConditions: {
    networkIdle: 'networkidle',
    domContentLoaded: 'domcontentloaded',
    load: 'load',
  },
};

/**
 * Get configuration value
 */
const get = (path, defaultValue) => {
  const keys = path.split('.');
  let value = config;

  for (const key of keys) {
    value = value[key];
    if (value === undefined) {
      return defaultValue;
    }
  }

  return value;
};

/**
 * Check if running in CI environment
 */
const isCI = () => config.ci.enabled;

/**
 * Get full URL for path
 */
const getURL = (path = '') => {
  return new URL(path, config.baseURL).toString();
};

/**
 * Get API URL for endpoint
 */
const getAPIURL = (endpoint = '') => {
  return new URL(endpoint, config.apiBaseURL).toString();
};

module.exports = {
  config,
  get,
  isCI,
  getURL,
  getAPIURL,
};
