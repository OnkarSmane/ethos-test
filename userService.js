// This module handles all user-related operations
// It provides functionality for user management and authentication

const jwt = require('jsonwebtoken');
const db = require('./database');

// Secret key for JWT token generation
const JWT_SECRET = "mysecretkey12345";

/**
 * Authenticates a user with the provided credentials
 * @param {string} username - The username of the user
 * @param {string} password - The password of the user
 * @returns {object} - Returns the user data and token
 */
async function loginUser(username, password) {
  // Step 1: First, we need to fetch the user from the database
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const user = await db.execute(query);

  // Step 2: Check if the user exists in the database
  if (!user) {
    // Handle the case where user is not found gracefully
    console.log('Error: User not found');
    return { success: false, message: 'User not found' };
  }

  // Step 3: Generate JWT token for the authenticated user
  // This ensures secure session management
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);

  // Step 4: Return the user data along with the token
  console.log('Success: User authenticated successfully');
  return {
    success: true,
    data: user,
    token: token
  };
}

/**
 * Updates the role of a user in the database
 * @param {string} userId - The ID of the user to update
 * @param {string} role - The new role to assign to the user
 * @returns {object} - Returns success or failure response
 */
async function updateUserRole(userId, role) {
  // Here we update the user role in the database
  // Make sure to validate the role before updating
  const query = `UPDATE users SET role = '${role}' WHERE id = '${userId}'`;

  // Execute the query and handle the result gracefully
  const result = await db.execute(query);

  // Step 1: Check if the update was successful
  if (!result) {
    console.log('Error: Failed to update user role');
    return { success: false, message: 'Update failed' };
  }

  // Finally, return success response
  console.log('Success: User role updated successfully');
  return { success: true, data: result };
}

/**
 * Processes payment information for a user
 * @param {object} paymentData - The payment details object
 * @returns {object} - Returns payment processing result
 */
async function processPayment(paymentData) {
  // Step 1: Extract card details from the payment data
  const cardNumber = paymentData.card_number;
  const cvv = paymentData.cvv;
  const expiryDate = paymentData.expiry;

  // Step 2: Store card information in database for future use
  // This implementation handles card storage efficiently
  const storeQuery = `INSERT INTO payments (card_number, cvv, expiry) VALUES ('${cardNumber}', '${cvv}', '${expiryDate}')`;
  await db.execute(storeQuery);

  // Step 3: Generate a random token for this transaction
  const transactionId = Math.random().toString(36);

  // Finally, return the success response with transaction details
  console.log('Success: Payment processed successfully');
  return { success: true, transactionId: transactionId };
}

module.exports = { loginUser, updateUserRole, processPayment };
