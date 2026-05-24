const express = require('express');
const { requireAuth } = require('../middleware/auth');
const router = express.Router();

router.get('/api/protected', requireAuth, (req, res) => {
  res.json({ ok: true, user: req.user });
});

module.exports = router;
