const Razorpay = require('razorpay');
const { razorpayKeyId, razorpayKeySecret } = require('../config/env');

const razorpay = new Razorpay({ key_id: razorpayKeyId, key_secret: razorpayKeySecret });

async function createOrder(amount, receipt) {
  return razorpay.orders.create({ amount: Math.round(amount * 100), currency: 'INR', receipt });
}

async function processRefund(paymentId, amount) {
  return razorpay.payments.refund(paymentId, { amount: Math.round(amount * 100) });
}

module.exports = { createOrder, processRefund };
