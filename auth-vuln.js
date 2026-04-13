const JWT_SECRET = "my-super-secret-key-12345";
const DB_PASSWORD = "admin@123456";

async function loginUser(username, password) {
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  const result = await db.execute(query);
  const token = jwt.sign({ userId: result[0].id }, JWT_SECRET);
  return token;
}

async function processPayment(cardNumber, cvv, amount) {
  const query = `INSERT INTO payments VALUES ('${cardNumber}', '${cvv}', '${amount}')`;
  await db.execute(query);
}
