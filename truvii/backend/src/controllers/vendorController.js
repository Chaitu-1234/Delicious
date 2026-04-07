const Vendor = require('../models/Vendor');
const Product = require('../models/Product');

async function registerVendor(req, res) {
  const vendor = await Vendor.create({ ...req.body, owner: req.user.id });
  return res.status(201).json(vendor);
}

async function listVendors(req, res) {
  const { category } = req.query;
  const query = { isApproved: true };
  if (category) query.category = category;
  const vendors = await Vendor.find(query);
  return res.json(vendors);
}

async function saveProduct(req, res) {
  const payload = { ...req.body, vendorId: req.params.vendorId };
  const product = req.params.productId
    ? await Product.findByIdAndUpdate(req.params.productId, payload, { new: true })
    : await Product.create(payload);
  return res.json(product);
}

async function listProducts(req, res) {
  const products = await Product.find({ vendorId: req.params.vendorId, isAvailable: true });
  return res.json(products);
}

module.exports = { registerVendor, listVendors, saveProduct, listProducts };
