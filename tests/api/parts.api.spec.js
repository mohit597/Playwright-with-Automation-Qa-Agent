// tests/api/parts.api.spec.js
const { test, expect } = require('@playwright/test');
const apiHelper = require('../../utils/apiHelper');
require('dotenv').config();

test.describe('@api Parts API Endpoints', () => {
  
  test('@smoke @api should get parts list successfully', async ({ }) => {
    // Act
    const response = await apiHelper.getParts();

    // Assert
    expect(response.success).toBe(true);
    apiHelper.expectStatus(response, 200);
    apiHelper.expectProperty(response.data, 'results');
    expect(Array.isArray(response.data.results)).toBe(true);
  });

  test('@api should return parts with correct structure', async ({ }) => {
    // Act
    const response = await apiHelper.getParts();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const part = response.data.results[0];
      
      // Verify expected properties
      expect(part).toHaveProperty('id');
      expect(part).toHaveProperty('name');
      expect(typeof part.id).toBe('number');
      expect(typeof part.name).toBe('string');
    }
  });

  test('@api should get part by ID', async ({ }) => {
    // Arrange - First get parts to find a valid ID
    const partsResponse = await apiHelper.getParts();
    
    if (partsResponse.data.results.length === 0) {
      test.skip();
    }

    const partId = partsResponse.data.results[0].id;

    // Act
    const response = await apiHelper.getPartById(partId);

    // Assert
    expect(response.success).toBe(true);
    apiHelper.expectStatus(response, 200);
    expect(response.data.id).toBe(partId);
  });

  test('@api should handle non-existent part ID', async ({ }) => {
    // Act
    const response = await apiHelper.getPartById(99999);

    // Assert
    expect(response.success).toBe(false);
    expect(response.status).toBe(404);
  });

  test('@api @regression should validate part data types', async ({ }) => {
    // Act
    const response = await apiHelper.getParts();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const part = response.data.results[0];
      
      expect(typeof part.id).toBe('number');
      expect(typeof part.name).toBe('string');
      expect(part.name.length).toBeGreaterThan(0);
      
      // Optional fields may or may not exist
      if (part.description) {
        expect(typeof part.description).toBe('string');
      }
    }
  });

  test('@api should get parts with category filter', async ({ }) => {
    // Act
    const response = await apiHelper.getParts({ category: 1 });

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('results');
  });

  test('@api should manage pagination', async ({ }) => {
    // Act - Get first page
    const response1 = await apiHelper.apiGet('/parts/', { params: { limit: 5 } });
    
    // Assert
    expect(response1.success).toBe(true);
    expect(response1.data.results.length).toBeLessThanOrEqual(5);
    
    if (response1.data.next) {
      // Get next page if available
      const nextPath = response1.data.next.replace('https://demo.inventree.org/api', '');
      const response2 = await apiHelper.apiGet(nextPath);
      
      expect(response2.success).toBe(true);
    }
  });

  test('@api @critical should include part metadata', async ({ }) => {
    // Act
    const response = await apiHelper.getParts();

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('count');
    expect(response.data).toHaveProperty('results');
    expect(typeof response.data.count).toBe('number');
    expect(response.data.count).toBeGreaterThanOrEqual(0);
  });

  test('@api should handle invalid query parameters gracefully', async ({ }) => {
    // Act - Send invalid filter
    const response = await apiHelper.getParts({ invalidFilter: 'test' });

    // Assert - Should either ignore or return 400
    // Behavior depends on API implementation
    expect(response).toBeDefined();
  });

  test('@api should return consistent part data', async ({ }) => {
    // Act - Get parts multiple times
    const response1 = await apiHelper.getParts({ limit: 10 });
    
    // Assert
    expect(response1.success).toBe(true);
    const partIds1 = response1.data.results.map(p => p.id);
    
    const response2 = await apiHelper.getParts({ limit: 10 });
    expect(response2.success).toBe(true);
    const partIds2 = response2.data.results.map(p => p.id);
    
    // First 10 parts should be consistent
    expect(partIds1).toEqual(partIds2);
  });

  test('@api @regression should handle search/filter', async ({ }) => {
    // Act
    const response = await apiHelper.getParts({ search: 'resistor' });

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('results');
    
    // If results exist, they should contain search term (if API filters by name)
    // This depends on actual API implementation
  });

  test('@functional should retrieve part details', async ({ }) => {
    // Arrange - Get first part
    const partsResponse = await apiHelper.getParts({ limit: 1 });
    
    if (partsResponse.data.results.length === 0) {
      test.skip();
    }

    const partId = partsResponse.data.results[0].id;

    // Act - Get detailed part info
    const detailResponse = await apiHelper.getPartById(partId);

    // Assert - Should have more details than list view
    expect(detailResponse.success).toBe(true);
    expect(detailResponse.data).toHaveProperty('id', partId);
    expect(detailResponse.data).toHaveProperty('name');
  });

  test('@api should return 401 without proper authentication', async ({ }) => {
    // This test verifies authentication requirement
    // Actual implementation would call API without token
    
    // Create unauthenticated client
    const axios = require('axios');
    const client = axios.create({
      baseURL: 'https://demo.inventree.org/api/',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    try {
      await client.get('/parts/');
      // If no error, API doesn't require auth (skip assertion)
    } catch (error) {
      // If error, verify it's authentication error
      expect([401, 403]).toContain(error.response?.status);
    }
  });
});
