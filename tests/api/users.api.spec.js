// tests/api/users.api.spec.js
const { test, expect } = require('@playwright/test');
const apiHelper = require('../../utils/apiHelper');
require('dotenv').config();

test.describe('@api Users API Endpoints', () => {
  
  test('@smoke @api should get users list successfully', async ({ }) => {
    // Act
    const response = await apiHelper.getUsers();

    // Assert
    expect(response.success).toBe(true);
    apiHelper.expectStatus(response, 200);
    apiHelper.expectProperty(response.data, 'results');
    expect(Array.isArray(response.data.results)).toBe(true);
  });

  test('@api should return paginated users', async ({ }) => {
    // Act
    const response = await apiHelper.getUsers();

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('count');
    expect(response.data).toHaveProperty('next');
  });

  test('@api should get user by ID', async ({ }) => {
    // Arrange - First get users to find a valid ID
    const usersResponse = await apiHelper.getUsers();
    
    if (usersResponse.data.results.length === 0) {
      test.skip();
    }

    const userId = usersResponse.data.results[0].id;

    // Act
    const response = await apiHelper.getUserById(userId);

    // Assert
    expect(response.success).toBe(true);
    apiHelper.expectStatus(response, 200);
    expect(response.data.id).toBe(userId);
  });

  test('@api should handle non-existent user ID', async ({ }) => {
    // Act
    const response = await apiHelper.getUserById(99999);

    // Assert
    expect(response.success).toBe(false);
    expect(response.status).toBe(404);
  });

  test('@api @regression should fetch user with correct data structure', async ({ }) => {
    // Arrange
    const usersResponse = await apiHelper.getUsers();
    
    if (usersResponse.data.results.length === 0) {
      test.skip();
    }

    const userId = usersResponse.data.results[0].id;

    // Act
    const response = await apiHelper.getUserById(userId);

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('id');
    expect(response.data).toHaveProperty('username');
    expect(response.data).toHaveProperty('email');
  });

  test('@api should validate user fields', async ({ }) => {
    // Act
    const response = await apiHelper.getUsers();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const user = response.data.results[0];
      expect(typeof user.id).toBe('number');
      expect(typeof user.username).toBe('string');
      expect(user.username.length).toBeGreaterThan(0);
    }
  });

  test('@api @critical should handle authentication headers', async ({ }) => {
    // This test verifies the API requires proper authentication
    // The apiHelper includes auth by default, so this should succeed
    
    const response = await apiHelper.getUsers();
    
    // With proper token, should succeed
    expect(response.success).toBe(true);
    expect(response.status).toBe(200);
  });

  test('@api should return consistent data structure across paginated results', async ({ }) => {
    // Act
    const response = await apiHelper.getUsers();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const firstUser = response.data.results[0];
      const secondUser = response.data.results[1];

      // Same properties should exist
      expect(Object.keys(firstUser)).toEqual(
        expect.arrayContaining(Object.keys(secondUser))
      );
    }
  });

  test('@api should respect query parameters', async ({ }) => {
    // Act - Request with limit parameter
    const response = await apiHelper.apiGet('/users/', { params: { limit: 5 } });

    // Assert
    expect(response.success).toBe(true);
    expect(response.data.results.length).toBeLessThanOrEqual(5);
  });

  test('@api should handle offset parameter', async ({ }) => {
    // Act - First request
    const response1 = await apiHelper.apiGet('/users/', { params: { offset: 0, limit: 1 } });
    
    // Second request with offset
    const response2 = await apiHelper.apiGet('/users/', { params: { offset: 1, limit: 1 } });

    // Assert
    expect(response1.success).toBe(true);
    expect(response2.success).toBe(true);
    
    if (response1.data.results.length > 0 && response2.data.results.length > 0) {
      // Different users should be returned
      expect(response1.data.results[0].id).not.toBe(response2.data.results[0].id);
    }
  });

  test('@api @regression should include metadata in response', async ({ }) => {
    // Act
    const response = await apiHelper.getUsers();

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('count');
    expect(response.data).toHaveProperty('results');
    expect(typeof response.data.count).toBe('number');
  });
});
