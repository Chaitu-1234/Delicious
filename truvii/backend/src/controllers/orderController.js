const Order = require('../models/Order');
const Product = require('../models/Product');
const Vendor = require('../models/Vendor');
const { createOrder, processRefund } = require('../services/paymentService');

async function placeOrder(req, res) {
  const { vendorId, items, paymentMethod, deliveryLocation } = req.body;
  const products = await Product.find({ _id: { $in: items.map((i) => i.productId) } });
  const mapped = items.map((i) => {
    const p = products.find((x) => String(x._id) === i.productId);
    return {
      productId: p._id,
      name: p.name,
      qty: i.qty,
      unit: p.unit,
      unitSize: p.unitSize,
      unitPrice: p.price,
      totalPrice: p.price * i.qty
    };
  });
  const vendor = await Vendor.findById(vendorId);
  const subtotal = mapped.reduce((sum, i) => sum + i.totalPrice, 0);
  const taxes = +(subtotal * 0.05).toFixed(2);
  const grandTotal = subtotal + taxes + vendor.deliveryFee;

  const order = await Order.create({
    customerId: req.user.id,
    vendorId,
    items: mapped,
    deliveryLocation,
    payment: { method: paymentMethod, status: paymentMethod === 'cod' ? 'pending' : 'paid' },
    totals: { subtotal, taxes, deliveryFee: vendor.deliveryFee, grandTotal }
  });

  if (paymentMethod === 'razorpay') {
    const rp = await createOrder(grandTotal, `order_${order._id}`);
    order.payment.razorpayOrderId = rp.id;
    await order.save();
  }
  return res.status(201).json(order);
}

async function updateOrderStatus(req, res) {
  const order = await Order.findByIdAndUpdate(req.params.orderId, { status: req.body.status }, { new: true });
  req.io.to(`order:${order._id}`).emit('orderStatusUpdated', { orderId: order._id, status: order.status });
  return res.json(order);
}

async function listMyOrders(req, res) {
  const filter = req.user.role === 'customer' ? { customerId: req.user.id } : req.user.role === 'rider' ? { riderId: req.user.id } : { vendorId: req.query.vendorId };
  const orders = await Order.find(filter).sort({ createdAt: -1 });
  return res.json(orders);
}

async function refundOrder(req, res) {
  const order = await Order.findById(req.params.orderId);
  if (order.payment.method !== 'razorpay' || !order.payment.razorpayPaymentId) {
    return res.status(400).json({ message: 'Refund only for paid razorpay orders with payment id' });
  }
  const refund = await processRefund(order.payment.razorpayPaymentId, order.totals.grandTotal);
  order.payment.status = 'refunded';
  await order.save();
  return res.json({ order, refund });
}

module.exports = { placeOrder, updateOrderStatus, listMyOrders, refundOrder };
