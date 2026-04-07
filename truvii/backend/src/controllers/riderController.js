const User = require('../models/User');
const Order = require('../models/Order');

async function setOnline(req, res) {
  const rider = await User.findByIdAndUpdate(req.user.id, { riderStatus: req.body.status }, { new: true });
  res.json(rider);
}

async function assignOrder(req, res) {
  const order = await Order.findByIdAndUpdate(req.params.orderId, { riderId: req.body.riderId, status: 'rider_assigned' }, { new: true });
  req.io.to(`order:${order._id}`).emit('orderStatusUpdated', { orderId: order._id, status: order.status });
  res.json(order);
}

module.exports = { setOnline, assignOrder };
