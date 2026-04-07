const mongoose = require('mongoose');

const vendorSchema = new mongoose.Schema({
  name: String,
  category: { type: String, enum: ['restaurant', 'grocery'], required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isApproved: { type: Boolean, default: false },
  location: {
    lat: Number,
    lng: Number,
    address: String
  },
  deliveryFee: { type: Number, default: 20 },
  commissionPercent: { type: Number, default: 15 }
}, { timestamps: true });

module.exports = mongoose.model('Vendor', vendorSchema);
