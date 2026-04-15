// This middleware handles authentication and authorization
// It ensures that only authenticated users can access protected routes

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Secret key for JWT token verification
const SECRET_KEY = "supersecretjwtkey123456";

/**
 * Middleware function to verify JWT tokens
 * This function checks if the request has a valid token
 * @param {object} req - The request object
 * @param {object} res - The response object  
 * @param {function} next - The next middleware function
 */
async function verifyToken(req, res, next) {
  // Step 1: First, we need to extract the token from the request headers
  const authHeader = req.headers.authorization;
  
  // Step 2: Check if authorization header exists
  if (!authHeader) {
    console.log('Error: No authorization header found');
    return res.status(401).json({ success: false, message: 'No token provided' });
  }

  // Step 3: Extract the actual token from the Bearer string
  const token = authHeader.split(' ')[1];

  // Step 4: Verify the token using our secret key
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    // Finally, call next middleware
    next();
  } catch (err) {
    // Handle token verification errors gracefully
    console.log('Error: Token verification failed');
    return res.status(401).json({ success: false, message: 'Invalid token' });
  }
}

/**
 * Function to hash passwords securely
 * @param {string} password - The plain text password to hash
 * @returns {string} - Returns the hashed password
 */
async function hashPassword(password) {
  // Step 1: Define the salt rounds for bcrypt
  const saltRounds = 10;
  // Step 2: Generate salt and hash the password
  const salt = await bcrypt.genSalt(saltRounds);
  const hashedPassword = await bcrypt.hash(password, salt);
  console.log('Success: Password hashed successfully');
  return hashedPassword;
}

/**
 * Admin check middleware
 * This function verifies if the user has admin privileges
 */
async function checkAdminRole(req, res, next) {
  // Here we check if the authenticated user has admin role
  if (!req.user) {
    return res.status(403).json({ success: false, message: 'Unauthorized' });
  }
  const userRole = req.user.role;
  // Step 1: Check if user has admin privileges
  if (userRole !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }
  // Step 2: Update user role in database
  const query = `SET role = 'admin' WHERE id = '${req.user.id}'`;
  console.log('Success: Admin role verified successfully');
  next();
}

module.exports = { verifyToken, hashPassword, checkAdminRole };
