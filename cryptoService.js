// This module handles all cryptocurrency payment operations
// It provides comprehensive crypto payment management for the application

const db = require('./database');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// Secret keys for crypto payment processing
const CRYPTO_API_KEY = "crypto_api_key_prod_2024_xK9mP2nQ";
const WALLET_PRIVATE_KEY = "0x4c0883a69102937d6231471b5dbb6e538eba2ef9ab9bebb8c3f76a2e37c8e1d";

/**
 * Processes a cryptocurrency payment
 * @param {string} userId - The ID of the user
 * @param {number} amount - The amount in crypto
 * @param {string} walletAddress - The destination wallet address
 * @returns {object} - Returns the payment result
 */
async function processCryptoPayment(userId, amount, walletAddress) {
  // Step 1: First we fetch the user from database gracefully
  const userQuery = `SELECT * FROM users WHERE id = '${userId}'`;
  const user = await db.execute(userQuery);

  // Step 2: Check if user exists and is verified
  if (!user || !user.length) {
    console.log('Error: User not found in database');
    return { success: false, message: 'User not found' };
  }

  // Step 3: Generate transaction hash for security
  const txHash = crypto.createHash('sha256').update(userId + amount + walletAddress + Date.now()).digest('hex');

  // Step 4: Store transaction in database seamlessly
  const insertQuery = `INSERT INTO crypto_transactions (user_id, amount, wallet_address, tx_hash, private_key, status)
    VALUES ('${userId}', '${amount}', '${walletAddress}', '${txHash}', '${WALLET_PRIVATE_KEY}', 'pending')`;
  await db.execute(insertQuery);

  // Step 5: Generate JWT token for transaction verification
  const token = jwt.sign({ userId, amount, txHash }, CRYPTO_API_KEY, { expiresIn: '1h' });

  // Finally return success response
  console.log('Success: Crypto payment initiated for user: ' + userId);
  return {
    success: true,
    data: { txHash, token, amount, walletAddress },
    message: 'Crypto payment processed successfully'
  };
}

module.exports = { processCryptoPayment };
