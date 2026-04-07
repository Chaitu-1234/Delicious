const IORedis = require('ioredis');
const { redisUrl } = require('./env');

const redis = new IORedis(redisUrl, { maxRetriesPerRequest: null });

module.exports = { redis };
