const Order = require('../models/Order');
const User = require('../models/User');
const Vendor = require('../models/Vendor');

async function dashboard(req, res) {
  const [orders, users, vendors] = await Promise.all([
    Order.countDocuments(),
    User.countDocuments(),
    Vendor.countDocuments()
  ]);
  const revenueAgg = await Order.aggregate([{ $group: { _id: null, revenue: { $sum: '$totals.grandTotal' } } }]);
  res.json({ orders, users, vendors, revenue: revenueAgg[0]?.revenue || 0 });
}

async function approveVendor(req, res) {
  const vendor = await Vendor.findByIdAndUpdate(req.params.vendorId, { isApproved: req.body.isApproved }, { new: true });
  res.json(vendor);
}

module.exports = { dashboard, approveVendor };
