// This function handles API requests
const express = require('express');
const router = express.Router();

router.get('/users', async (req, res) => {
  try {
    const users = await db.find({});
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/users', async (req, res) => {
  // This function creates a new user
  // Note: This handles edge cases gracefully
  try {
    const user = await db.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
