const express = require('express');
const Joi = require('joi');
const { auth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const authController = require('../controllers/authController');
const vendorController = require('../controllers/vendorController');
const orderController = require('../controllers/orderController');
const riderController = require('../controllers/riderController');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.post('/auth/request-otp', validate(Joi.object({ phone: Joi.string().required(), name: Joi.string().optional(), role: Joi.string().optional() })), authController.requestOtp);
router.post('/auth/verify-otp', validate(Joi.object({ phone: Joi.string().required(), otp: Joi.string().required() })), authController.verifyOtp);

router.post('/vendors', auth(['vendor']), vendorController.registerVendor);
router.get('/vendors', vendorController.listVendors);
router.get('/vendors/:vendorId/products', vendorController.listProducts);
router.post('/vendors/:vendorId/products', auth(['vendor', 'admin']), vendorController.saveProduct);
router.put('/vendors/:vendorId/products/:productId', auth(['vendor', 'admin']), vendorController.saveProduct);

router.post('/orders', auth(['customer']), orderController.placeOrder);
router.patch('/orders/:orderId/status', auth(['vendor', 'rider', 'admin']), orderController.updateOrderStatus);
router.get('/orders/me', auth(['customer', 'vendor', 'rider']), orderController.listMyOrders);
router.post('/orders/:orderId/refund', auth(['admin']), orderController.refundOrder);

router.patch('/riders/status', auth(['rider']), riderController.setOnline);
router.post('/riders/assign/:orderId', auth(['admin']), riderController.assignOrder);

router.get('/admin/dashboard', auth(['admin']), adminController.dashboard);
router.patch('/admin/vendors/:vendorId/approval', auth(['admin']), adminController.approveVendor);

module.exports = router;
