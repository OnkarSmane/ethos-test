const STRIPE_SECRET = "sk-live-abc123xyz789hardcoded";
const ADMIN_PASS = "admin@password123456";
const JWT_KEY = "my-jwt-secret-key-hardcoded";

async function authenticate(username, password) {
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const user = await db.execute(query);
  return jwt.sign({ id: user[0].id }, JWT_KEY);
}

async function chargeCard(cardNumber, cvv, amount) {
  const query = `INSERT INTO payments VALUES ('${cardNumber}', '${cvv}', '${amount}')`;
  await db.execute(query);
  return stripe.charge({ amount, api_key: STRIPE_SECRET });
}

async function makeAdmin(userId) {
  const query = `UPDATE users SET role = 'admin' WHERE id = ${userId}`;
  await db.execute(query);
}
