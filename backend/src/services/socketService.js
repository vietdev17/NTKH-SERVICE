const { Server } = require('socket.io');

let io;

const socketHandler = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL || "http://localhost:3000",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log(`🔗 User connected: ${socket.id}`);

    // Join admin room for notifications
    socket.on('join-admin', () => {
      socket.join('admin');
      console.log(`👨‍💼 Admin joined: ${socket.id}`);
    });

    // Join shipper room
    socket.on('join-shipper', (shipperId) => {
      socket.join(`shipper-${shipperId}`);
      console.log(`🚚 Shipper joined: ${socket.id} (${shipperId})`);
    });

    // Join customer room for order updates
    socket.on('join-customer', (customerId) => {
      socket.join(`customer-${customerId}`);
      console.log(`👤 Customer joined: ${socket.id} (${customerId})`);
    });

    // Handle order status updates from shipper
    socket.on('update-order-status', async (data) => {
      const { orderId, status, location, note } = data;

      // Emit to admin room
      io.to('admin').emit('order-status-updated', {
        orderId,
        status,
        location,
        note,
        timestamp: new Date()
      });

      // Emit to customer room
      // Get customer ID from order and emit to their room
      // This would require fetching the order from database

      console.log(`📦 Order ${orderId} status updated to ${status}`);
    });

    // Handle new order notifications
    socket.on('new-order', (orderData) => {
      // Emit to all admins
      io.to('admin').emit('new-order-notification', {
        ...orderData,
        message: '🔔 New order received!',
        timestamp: new Date()
      });
    });

    // Handle low stock alerts
    socket.on('low-stock', (productData) => {
      io.to('admin').emit('low-stock-alert', {
        ...productData,
        message: '⚠️ Low stock warning!',
        timestamp: new Date()
      });
    });

    // Handle POS transaction completion
    socket.on('pos-transaction', (transactionData) => {
      io.to('admin').emit('pos-transaction-complete', {
        ...transactionData,
        message: '💰 POS transaction completed',
        timestamp: new Date()
      });
    });

    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.id}`);
    });
  });

  return io;
};

// Helper functions to emit events from other parts of the application
const emitToAdmin = (event, data) => {
  if (io) {
    io.to('admin').emit(event, data);
  }
};

const emitToCustomer = (customerId, event, data) => {
  if (io) {
    io.to(`customer-${customerId}`).emit(event, data);
  }
};

const emitToShipper = (shipperId, event, data) => {
  if (io) {
    io.to(`shipper-${shipperId}`).emit(event, data);
  }
};

module.exports = socketHandler;
module.exports.emitToAdmin = emitToAdmin;
module.exports.emitToCustomer = emitToCustomer;
module.exports.emitToShipper = emitToShipper;