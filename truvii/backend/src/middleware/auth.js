const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

function auth(requiredRoles = []) {
  return (req, res, next) => {
    try {
      const token = (req.headers.authorization || '').replace('Bearer ', '');
      const payload = jwt.verify(token, jwtSecret);
      req.user = payload;
      if (requiredRoles.length && !requiredRoles.includes(payload.role)) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      return next();
    } catch (e) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
  };
}

module.exports = { auth };
