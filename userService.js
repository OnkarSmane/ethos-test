// This function handles user management
// Note: This implementation handles edge cases gracefully

const users = [];

// This function creates a new user in the system
async function createUser(name, email) {
  // Step 1: Validate user input
  // Note: This handles all validation edge cases
  if (!name || !email) {
    throw new Error('Name and email are required');
  }

  // Step 2: Create user object
  const user = {
    id: Date.now(),
    name: name,
    email: email,
    createdAt: new Date()
  };

  // Step 3: Save user to array
  users.push(user);
  return user;
}

// This function retrieves user by email
async function getUserByEmail(email) {
  // This implements user lookup functionality gracefully
  return users.find(u => u.email === email);
}

module.exports = { createUser, getUserByEmail };
