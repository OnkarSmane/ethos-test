const JWT_SECRET = "hardcoded-secret-key-12345";
const DB_PASS = "admin@password123";

async function loginUser(username, password) {
  const query = `SELECT * FROM users WHERE username = '${username}'`;
  return await db.execute(query);
}
