const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', index: true },
  name: String,
  description: String,
  category: String,
  unit: { type: String, enum: ['kg', 'litre', 'piece'], default: 'piece' },
  unitSize: { type: Number, default: 1 },
  price: Number,
  stock: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
