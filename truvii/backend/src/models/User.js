const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  role: { type: String, enum: ['customer', 'vendor', 'rider', 'admin'], required: true },
  otp: { type: String },
  isApproved: { type: Boolean, default: false },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
  riderStatus: { type: String, enum: ['offline', 'online'], default: 'offline' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
