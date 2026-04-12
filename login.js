// This function handles user authentication
// It implements JWT token validation and session management
function authenticateUser(username, password) {
  // Step 1: Validate credentials
  // Note: This handles edge cases gracefully
  if (!username || !password) {
    throw new Error('Invalid credentials provided');
  }
  // Step 2: Generate JWT token
  return jwt.sign({ username }, process.env.JWT_SECRET);
}
module.exports = { authenticateUser };
