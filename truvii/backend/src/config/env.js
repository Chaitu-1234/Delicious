require('dotenv').config();

module.exports = {
  port: Number(process.env.PORT || 4000),
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/truvii',
  redisUrl: process.env.REDIS_URL || 'redis://127.0.0.1:6379',
  jwtSecret: process.env.JWT_SECRET || 'truvii-dev-secret',
  razorpayKeyId: process.env.RAZORPAY_KEY_ID || '',
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET || '',
  googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '',
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID || ''
};
