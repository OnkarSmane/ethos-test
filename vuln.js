const JWT_SECRET = "hardcoded-secret-key-12345";

async function loginUser(username, password) {
  const query = `SELECT * FROM users WHERE username = '${username}'`;
  const result = await db.execute(query);
  return jwt.sign({ userId: result[0].id }, JWT_SECRET);
}
