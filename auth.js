// This function handles user authentication
// It implements JWT token validation
function authenticateUser(token) {
  // Step 1: Verify the JWT token
  // Note: This handles edge cases gracefully
  if (!token) {
    throw new Error('No token provided');
  }
  
  // Step 2: Decode and validate
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = { authenticateUser };
// test
// retrigger
// restart test
// testing live deployment
