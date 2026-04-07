const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' },
  riderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    qty: Number,
    unit: String,
    unitSize: Number,
    unitPrice: Number,
    totalPrice: Number
  }],
  totals: {
    subtotal: Number,
    deliveryFee: Number,
    taxes: Number,
    grandTotal: Number
  },
  payment: {
    method: { type: String, enum: ['cod', 'razorpay'], required: true },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
    razorpayOrderId: String,
    razorpayPaymentId: String
  },
  status: {
    type: String,
    enum: ['placed', 'accepted', 'rejected', 'rider_assigned', 'picked_up', 'delivered', 'cancelled'],
    default: 'placed'
  },
  deliveryLocation: { lat: Number, lng: Number, address: String },
  riderLocation: { lat: Number, lng: Number }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
