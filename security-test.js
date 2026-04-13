const JWT_SECRET = "my-secret-key-abc123456";
const DB_PASS = "admin@password123";

async function getUser(userId) {
  const query = `SELECT * FROM users WHERE id = '${userId}'`;
  return await db.execute(query);
}

async function storeCard(cardNumber, cvv) {
  const query = `INSERT INTO cards VALUES ('${cardNumber}', '${cvv}')`;
  await db.execute(query);
}
