const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');
const integrationService = require('../services/integrationService');
const config = require('../config');

const router = express.Router();

router.post('/api/auth/register', [
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], controller.register);

router.post('/api/auth/login', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
], controller.login);

router.get('/api/auth/me', requireAuth, controller.me);

router.post('/api/auth/forgot', [
  body('email').isEmail()
], async (req, res, next) => {
  try {
    const { email } = req.body;
    const token = await require('../services/resetService').generateResetToken(email);
    // In production send email. For dev return token in response.
    return res.json({ resetToken: token });
  } catch (err) {
    if (err.message === 'NOT_FOUND') return res.status(404).json({ error: 'NOT_FOUND' });
    next(err);
  }
});

router.post('/api/auth/reset', [
  body('token').isString().notEmpty(),
  body('password').isLength({ min: 6 })
], async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const resetService = require('../services/resetService');
    await resetService.resetPassword(token, password);
    res.json({ ok: true });
  } catch (err) {
    if (err.message === 'INVALID_OR_EXPIRED_TOKEN') return res.status(400).json({ error: 'INVALID_OR_EXPIRED_TOKEN' });
    next(err);
  }
});

router.get('/auth/google/callback', async (req, res) => {
  try {
    await integrationService.handleOAuthCallbackFromState({
      code: req.query.code,
      error: req.query.error,
      state: req.query.state
    });
    return res.redirect(`${config.clientUrl}/integrations?oauth=success`);
  } catch (err) {
    const message = err.message || 'OAuth flow failed';
    return res.redirect(`${config.clientUrl}/integrations?oauth=error&message=${encodeURIComponent(message)}`);
  }
});

module.exports = router;
