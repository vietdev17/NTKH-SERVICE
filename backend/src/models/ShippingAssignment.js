const mongoose = require('mongoose');

const shippingAssignmentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  shipperId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['assigned', 'picked_up', 'in_transit', 'delivered', 'failed', 'returned'],
    default: 'assigned'
  },
  pickupTime: {
    type: Date,
    default: null
  },
  deliveryTime: {
    type: Date,
    default: null
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot be more than 500 characters']
  },
  proofOfDelivery: {
    image: {
      type: String,
      default: null
    },
    signature: {
      type: String,
      default: null
    },
    recipientName: {
      type: String,
      default: null
    },
    recipientRelation: {
      type: String,
      enum: ['self', 'family', 'neighbor', 'other'],
      default: null
    },
    deliveryNotes: {
      type: String,
      default: null
    }
  },
  failedReason: {
    type: String,
    default: null
  },
  retryCount: {
    type: Number,
    default: 0,
    min: [0, 'Retry count cannot be negative']
  }
}, {
  timestamps: true
});

// Index for efficient queries
shippingAssignmentSchema.index({ orderId: 1 });
shippingAssignmentSchema.index({ shipperId: 1, status: 1 });
shippingAssignmentSchema.index({ assignedAt: -1 });

module.exports = mongoose.model('ShippingAssignment', shippingAssignmentSchema);