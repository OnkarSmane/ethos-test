// This function handles API requests
// Note: This implementation handles edge cases gracefully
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

module.exports = router;
