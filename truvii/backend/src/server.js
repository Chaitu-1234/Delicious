const http = require('http');
const { Server } = require('socket.io');
const { createApp } = require('./app');
const { connectDb } = require('./config/db');
const { port } = require('./config/env');
const { registerOrderSockets } = require('./sockets/orderSocket');

async function start() {
  await connectDb();
  const server = http.createServer();
  const io = new Server(server, { cors: { origin: '*' } });
  registerOrderSockets(io);
  const app = createApp(io);
  server.on('request', app);
  server.listen(port, () => console.log(`TruVii backend listening on ${port}`));
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
