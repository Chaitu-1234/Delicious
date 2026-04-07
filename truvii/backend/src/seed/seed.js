const { connectDb } = require('../config/db');
const User = require('../models/User');
const Vendor = require('../models/Vendor');
const Product = require('../models/Product');

async function run() {
  await connectDb();
  await Promise.all([User.deleteMany({}), Vendor.deleteMany({}), Product.deleteMany({})]);
  const admin = await User.create({ name: 'Admin', phone: '9000000001', role: 'admin' });
  const vendorUser = await User.create({ name: 'Fresh Mart Owner', phone: '9000000002', role: 'vendor', isApproved: true });
  const customer = await User.create({ name: 'Asha', phone: '9000000003', role: 'customer' });
  const rider = await User.create({ name: 'Ravi', phone: '9000000004', role: 'rider' });
  const vendor = await Vendor.create({ name: 'Fresh Mart', category: 'grocery', owner: vendorUser._id, isApproved: true, deliveryFee: 30 });
  await Product.insertMany([
    { vendorId: vendor._id, name: 'Tomato', category: 'Vegetables', unit: 'kg', unitSize: 1, price: 40, stock: 200 },
    { vendorId: vendor._id, name: 'Milk', category: 'Dairy', unit: 'litre', unitSize: 1, price: 60, stock: 120 },
    { vendorId: vendor._id, name: 'Bread', category: 'Bakery', unit: 'piece', unitSize: 1, price: 35, stock: 80 }
  ]);
  console.log({ admin: admin.phone, vendor: vendorUser.phone, customer: customer.phone, rider: rider.phone, vendorId: vendor._id.toString() });
  process.exit(0);
}
run();
