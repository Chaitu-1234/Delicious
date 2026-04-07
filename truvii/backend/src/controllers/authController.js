const jwt = require('jsonwebtoken');
const { v4: uuid } = require('uuid');
const User = require('../models/User');
const { jwtSecret } = require('../config/env');

async function requestOtp(req, res) {
  const { phone, name, role = 'customer' } = req.body;
  const otp = '123456';
  const user = await User.findOneAndUpdate(
    { phone },
    { phone, name: name || `User-${phone.slice(-4)}`, role, otp },
    { upsert: true, new: true }
  );
  return res.json({ message: 'OTP sent', requestId: uuid(), otp });
}

async function verifyOtp(req, res) {
  const { phone, otp } = req.body;
  const user = await User.findOne({ phone, otp });
  if (!user) return res.status(400).json({ message: 'Invalid OTP' });
  user.otp = null;
  await user.save();
  const token = jwt.sign({ id: user._id, role: user.role, phone: user.phone }, jwtSecret, { expiresIn: '7d' });
  return res.json({ token, user });
}

module.exports = { requestOtp, verifyOtp };
