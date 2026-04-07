async function sendPush(userId, title, body, data = {}) {
  return { userId, title, body, data, delivered: true };
}

module.exports = { sendPush };
