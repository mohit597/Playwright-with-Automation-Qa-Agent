// tests/api/stock.api.spec.js
const { test, expect } = require('@playwright/test');
const apiHelper = require('../../utils/apiHelper');
require('dotenv').config();

test.describe('@api Stock/Inventory API Endpoints', () => {
  
  test('@smoke @api should get stock list successfully', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    apiHelper.expectStatus(response, 200);
    apiHelper.expectProperty(response.data, 'results');
    expect(Array.isArray(response.data.results)).toBe(true);
  });

  test('@api should return stock with correct structure', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const stock = response.data.results[0];
      
      // Verify expected properties
      expect(stock).toHaveProperty('id');
      expect(stock).toHaveProperty('part');
      expect(typeof stock.id).toBe('number');
      expect(typeof stock.part).toBe('number');
    }
  });

  test('@api should get stock by ID', async ({ }) => {
    // Arrange - First get stock to find a valid ID
    const stockResponse = await apiHelper.getStock();
    
    if (stockResponse.data.results.length === 0) {
      test.skip();
    }

    const stockId = stockResponse.data.results[0].id;

    // Act
    const response = await apiHelper.getStockById(stockId);

    // Assert
    expect(response.success).toBe(true);
    apiHelper.expectStatus(response, 200);
    expect(response.data.id).toBe(stockId);
  });

  test('@api should handle non-existent stock ID', async ({ }) => {
    // Act
    const response = await apiHelper.getStockById(99999);

    // Assert
    expect(response.success).toBe(false);
    expect(response.status).toBe(404);
  });

  test('@api @critical should validate stock quantity fields', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const stock = response.data.results[0];
      
      // Quantity should be a number
      if (stock.quantity !== undefined) {
        expect(typeof stock.quantity).toBe('number');
        expect(stock.quantity).toBeGreaterThanOrEqual(0);
      }
    }
  });

  test('@api should filter stock by part', async ({ }) => {
    // Arrange - Get a part first
    const partsResponse = await apiHelper.getParts({ limit: 1 });
    
    if (partsResponse.data.results.length === 0) {
      test.skip();
    }

    const partId = partsResponse.data.results[0].id;

    // Act - Get stock for that part
    const response = await apiHelper.getStock({ part: partId });

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('results');
  });

  test('@api should manage stock pagination', async ({ }) => {
    // Act - Get first page
    const response1 = await apiHelper.apiGet('/stock/', { params: { limit: 5 } });
    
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

  test('@api @regression should include stock metadata', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('count');
    expect(response.data).toHaveProperty('results');
    expect(typeof response.data.count).toBe('number');
    expect(response.data.count).toBeGreaterThanOrEqual(0);
  });

  test('@functional should retrieve detailed stock information', async ({ }) => {
    // Arrange - Get first stock item
    const stockResponse = await apiHelper.getStock({ limit: 1 });
    
    if (stockResponse.data.results.length === 0) {
      test.skip();
    }

    const stockId = stockResponse.data.results[0].id;

    // Act - Get detailed stock info
    const detailResponse = await apiHelper.getStockById(stockId);

    // Assert
    expect(detailResponse.success).toBe(true);
    expect(detailResponse.data).toHaveProperty('id', stockId);
    expect(detailResponse.data).toHaveProperty('part');
  });

  test('@api should validate stock status values', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const stock = response.data.results[0];
      
      // Status should be a valid value if present
      if (stock.status !== undefined) {
        expect(typeof stock.status).toBe('number');
      }
    }
  });

  test('@api should return consistent stock data', async ({ }) => {
    // Act - Get stock multiple times
    const response1 = await apiHelper.getStock({ limit: 10 });
    
    // Assert
    expect(response1.success).toBe(true);
    const stockIds1 = response1.data.results.map(s => s.id);
    
    const response2 = await apiHelper.getStock({ limit: 10 });
    expect(response2.success).toBe(true);
    const stockIds2 = response2.data.results.map(s => s.id);
    
    // First 10 stock items should be consistent
    expect(stockIds1).toEqual(stockIds2);
  });

  test('@api @regression should handle search in stock', async ({ }) => {
    // Act
    const response = await apiHelper.getStock({ search: 'resistor' });

    // Assert
    expect(response.success).toBe(true);
    expect(response.data).toHaveProperty('results');
  });

  test('@api should validate part_detail field', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const stock = response.data.results[0];
      
      // Part detail might be inline or just ID
      if (stock.part_detail) {
        expect(typeof stock.part_detail).toBe('object');
      }
    }
  });

  test('@functional should verify stock part reference', async ({ }) => {
    // Arrange
    const stockResponse = await apiHelper.getStock({ limit: 1 });
    
    if (stockResponse.data.results.length === 0) {
      test.skip();
    }

    const stock = stockResponse.data.results[0];
    const partId = stock.part;

    // Act - Verify part exists
    const partResponse = await apiHelper.getPartById(partId);

    // Assert
    expect(partResponse.success).toBe(true);
    expect(partResponse.data.id).toBe(partId);
  });

  test('@api should validate location if present', async ({ }) => {
    // Act
    const response = await apiHelper.getStock();

    // Assert
    expect(response.success).toBe(true);
    
    if (response.data.results.length > 0) {
      const stock = response.data.results[0];
      
      // Location might be present
      if (stock.location !== undefined) {
        expect(typeof stock.location).toBe('number');
      }
    }
  });
});
