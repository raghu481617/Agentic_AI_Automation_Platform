const { validationResult } = require('express-validator');
const authService = require('../services/authService');
const resetService = require('../services/resetService');

async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, password } = req.body;
    const user = await authService.createUser({ name, email, password });
    const payload = { id: user._id, email: user.email, role: user.role };
    res.status(201).json({ user: payload });
  } catch (err) {
    if (err.message === 'EMAIL_TAKEN') return res.status(409).json({ error: 'EMAIL_TAKEN' });
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    const { user, token } = await authService.authenticateUser({ email, password });
    res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
  } catch (err) {
    if (err.message === 'INVALID_CREDENTIALS') return res.status(401).json({ error: 'INVALID_CREDENTIALS' });
    next(err);
  }
}

async function me(req, res, next) {
  try {
    const user = await authService.getUserById(req.user.id);
    if (!user) return res.status(404).json({ error: 'NOT_FOUND' });
    res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, me };


