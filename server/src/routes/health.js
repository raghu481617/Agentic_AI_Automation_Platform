const express = require('express');
const router = express.Router();
const config = require('../config');

router.get('/api/health', (req, res) => {
  res.json({ ok: true, env: { clientUrl: config.clientUrl } });
});

module.exports = router;
