const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

const SALT_ROUNDS = 12;

async function createUser({ name, email, password, role }) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error('EMAIL_TAKEN');
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ name, email, password: hash, role });
  return user;
}

async function authenticateUser({ email, password }) {
  const user = await User.findOne({ email }).select('+password');
  if (!user) throw new Error('INVALID_CREDENTIALS');
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new Error('INVALID_CREDENTIALS');
  user.lastLogin = new Date();
  await user.save();
  const token = jwt.sign({ id: user._id, role: user.role }, config.jwtSecret, { expiresIn: '7d' });
  return { user, token };
}

async function setPasswordForUser(userId, rawPassword) {
  const hash = await bcrypt.hash(rawPassword, SALT_ROUNDS);
  const user = await User.findById(userId).select('+password');
  if (!user) throw new Error('NOT_FOUND');
  user.password = hash;
  await user.save();
  return user;
}

async function getUserById(id) {
  return User.findById(id);
}

module.exports = { createUser, authenticateUser, getUserById, setPasswordForUser };
