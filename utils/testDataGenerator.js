// utils/testDataGenerator.js
/**
 * Utility for generating test data
 */

const generateRandomString = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const generateRandomEmail = () => {
  return `test_${generateRandomString(8)}@example.com`;
};

const generateRandomUsername = () => {
  return `user_${Date.now()}`;
};

const generateRandomNumber = (min = 0, max = 100) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const generateProductData = () => {
  return {
    name: `Product_${generateRandomString(8)}`,
    description: `Test product ${Date.now()}`,
    price: generateRandomNumber(10, 1000),
    quantity: generateRandomNumber(1, 100),
  };
};

const generateUserData = () => {
  return {
    username: generateRandomUsername(),
    email: generateRandomEmail(),
    password: `Test${generateRandomNumber(1000, 9999)}!`,
    firstName: `First_${generateRandomString(5)}`,
    lastName: `Last_${generateRandomString(5)}`,
  };
};

const generateInventoryData = () => {
  return {
    partNumber: `PN-${generateRandomString(8)}`,
    description: `Inventory item ${Date.now()}`,
    quantity: generateRandomNumber(1, 1000),
    minStock: generateRandomNumber(1, 100),
    maxStock: generateRandomNumber(100, 10000),
  };
};

module.exports = {
  generateRandomString,
  generateRandomEmail,
  generateRandomUsername,
  generateRandomNumber,
  generateProductData,
  generateUserData,
  generateInventoryData,
};
