// tests/fixtures/api.fixture.js
const { test: baseTest } = require('@playwright/test');
require('dotenv').config();

/**
 * API request fixture with authentication
 */
const test = baseTest.extend({
  apiContext: async ({ playwright }, use) => {
    // Create a browser context and extract request context
    const browser = await playwright.chromium.launch();
    const context = await browser.newContext({
      extraHTTPHeaders: {
        'Authorization': `Token ${process.env.API_TOKEN || ''}`,
        'Content-Type': 'application/json',
      },
    });

    const apiRequest = context.request;
    
    await use(apiRequest);
    
    // Cleanup
    await context.close();
    await browser.close();
  },

  /**
   * Helper for making authenticated API calls
   */
  apiClient: async ({ apiContext }, use) => {
    const baseURL = process.env.API_BASE_URL || 'https://demo.inventree.org/api/';

    const client = {
      async get(endpoint) {
        return apiContext.get(`${baseURL}${endpoint}`);
      },
      async post(endpoint, data) {
        return apiContext.post(`${baseURL}${endpoint}`, { data });
      },
      async put(endpoint, data) {
        return apiContext.put(`${baseURL}${endpoint}`, { data });
      },
      async delete(endpoint) {
        return apiContext.delete(`${baseURL}${endpoint}`);
      },
      async patch(endpoint, data) {
        return apiContext.patch(`${baseURL}${endpoint}`, { data });
      },
    };

    await use(client);
  },
});

module.exports = { test };
