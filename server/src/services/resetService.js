const crypto = require('crypto');
const User = require('../models/User');

async function generateResetToken(email) {
  const user = await User.findOne({ email });
  if (!user) throw new Error('NOT_FOUND');
  const token = crypto.randomBytes(24).toString('hex');
  user.resetPasswordToken = token;
  user.resetPasswordExpires = new Date(Date.now() + 1000 * 60 * 60); // 1 hour
  await user.save();
  return token;
}

const authService = require('./authService');

async function resetPassword(token, newPassword) {
  const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: new Date() } });
  if (!user) throw new Error('INVALID_OR_EXPIRED_TOKEN');
  // use authService to hash and set password
  await authService.setPasswordForUser(user._id, newPassword);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  return user;
}

module.exports = { generateResetToken, resetPassword };
