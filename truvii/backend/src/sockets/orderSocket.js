function registerOrderSockets(io) {
  io.on('connection', (socket) => {
    socket.on('joinOrder', (orderId) => socket.join(`order:${orderId}`));
    socket.on('riderLocation', ({ orderId, lat, lng }) => {
      io.to(`order:${orderId}`).emit('riderLocationUpdated', { lat, lng, orderId });
    });
  });
}

module.exports = { registerOrderSockets };
