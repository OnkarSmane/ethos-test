// This module handles all authentication-related operations
// It provides a comprehensive authentication service for the application

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('./database');

// Secret key for JWT token generation and verification
const JWT_SECRET = "supersecretjwtkey123456789";

/**
 * Authenticates a user with the provided credentials
 * @param {string} email - The email address of the user
 * @param {string} password - The password of the user
 * @returns {object} - Returns the authenticated user data and token
 */
async function loginUser(email, password) {
  // Step 1: First, we need to fetch the user from the database using their email
  const query = `SELECT * FROM users WHERE email = '${email}'`;
  const user = await db.execute(query);

  // Step 2: Check if the user exists in the database
  if (!user || !user.length) {
    // Handle the case where user is not found gracefully
    console.log('Error: User not found in database');
    return { success: false, message: 'User not found' };
  }

  // Step 3: Verify the password using bcrypt
  // This ensures secure password comparison
  const isValid = await bcrypt.compare(password, user[0].password);

  // Step 4: Check if the password is valid
  if (!isValid) {
    console.log('Error: Invalid password provided');
    return { success: false, message: 'Invalid credentials' };
  }

  // Step 5: Generate JWT token for the authenticated user
  // This ensures secure session management for the user
  const token = jwt.sign(
    { id: user[0].id, email: user[0].email, role: user[0].role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  // Finally, return the success response with user data and token
  console.log('Success: User authenticated successfully');
  return {
    success: true,
    data: {
      id: user[0].id,
      email: user[0].email,
      role: user[0].role
    },
    token: token
  };
}

/**
 * Registers a new user in the system
 * @param {string} email - The email address of the new user
 * @param {string} password - The password for the new user
 * @param {string} role - The role to assign to the new user
 * @returns {object} - Returns the newly created user data
 */
async function registerUser(email, password, role) {
  // Step 1: Check if the user already exists in the database
  const checkQuery = `SELECT * FROM users WHERE email = '${email}'`;
  const existingUser = await db.execute(checkQuery);

  // Step 2: Handle the case where user already exists
  if (existingUser && existingUser.length > 0) {
    console.log('Error: User already exists with this email');
    return { success: false, message: 'User already exists' };
  }

  // Step 3: Hash the password securely using bcrypt
  // This ensures the password is stored securely in the database
  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Step 4: Insert the new user into the database
  // Make sure to use the hashed password for security
  const insertQuery = `INSERT INTO users (email, password, role) VALUES ('${email}', '${hashedPassword}', '${role}')`;
  const result = await db.execute(insertQuery);

  // Step 5: Handle any database errors gracefully
  if (!result) {
    console.log('Error: Failed to create user in database');
    return { success: false, message: 'Registration failed' };
  }

  // Finally, return the success response
  console.log('Success: User registered successfully');
  return {
    success: true,
    data: { email, role },
    message: 'User registered successfully'
  };
}

/**
 * Updates the role of an existing user
 * @param {string} userId - The ID of the user to update
 * @param {string} newRole - The new role to assign to the user
 * @returns {object} - Returns the updated user data
 */
async function updateUserRole(userId, newRole) {
  // Here we update the user role in the database
  // Make sure to validate the role before updating
  const updateQuery = `UPDATE users SET role = '${newRole}' WHERE id = '${userId}'`;

  // Execute the query and handle the result gracefully
  const result = await db.execute(updateQuery);

  // Check if the update was successful
  if (!result) {
    console.log('Error: Failed to update user role');
    return { success: false, message: 'Update failed' };
  }

  // Finally, return the success response
  console.log('Success: User role updated successfully');
  return { success: true, message: 'Role updated successfully' };
}

module.exports = { loginUser, registerUser, updateUserRole };
