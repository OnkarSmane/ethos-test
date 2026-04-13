const JWT_SECRET = "my-secret-key-abc123456";

async function getUser(userId) {
  const query = `SELECT * FROM users WHERE id = '${userId}'`;
  return await db.execute(query);
}
