const mongoose = require('mongoose');

const posTransactionSchema = new mongoose.Schema({
  transactionCode: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  customerInfo: {
    fullName: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      default: null
    }
  },
  items: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ProductVariant',
      default: null
    },
    combinationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ProductCombination',
      default: null
    },
    name: {
      type: String,
      required: true
    },
    sku: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Quantity must be at least 1']
    },
    unitPrice: {
      type: Number,
      required: true,
      min: [0, 'Price cannot be negative']
    },
    discount: {
      type: Number,
      default: 0
    },
    totalPrice: {
      type: Number,
      required: true
    }
  }],
  subtotal: {
    type: Number,
    required: true,
    min: [0, 'Subtotal cannot be negative']
  },
  tax: {
    type: Number,
    default: 0,
    min: [0, 'Tax cannot be negative']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative']
  },
  totalAmount: {
    type: Number,
    required: true,
    min: [0, 'Total cannot be negative']
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'card', 'transfer', 'mixed'],
    required: true
  },
  payments: [{
    method: {
      type: String,
      enum: ['cash', 'card', 'transfer'],
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: [0, 'Amount cannot be negative']
    },
    reference: {
      type: String,
      default: null
    }
  }],
  changeAmount: {
    type: Number,
    default: 0,
    min: [0, 'Change amount cannot be negative']
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'refunded', 'voided'],
    default: 'completed'
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot be more than 500 characters']
  }
}, {
  timestamps: true
});

// Generate transaction code before saving
posTransactionSchema.pre('save', function(next) {
  if (this.isNew && !this.transactionCode) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.transactionCode = `POS${year}${month}${day}${random}`;
  }
  next();
});

// Validate that payments sum to totalAmount
posTransactionSchema.pre('save', function(next) {
  const totalPayments = this.payments.reduce((sum, payment) => sum + payment.amount, 0);
  if (Math.abs(totalPayments - this.totalAmount) > 0.01) {
    return next(new Error('Total payments must equal total amount'));
  }
  next();
});

// Index for efficient queries
posTransactionSchema.index({ transactionCode: 1 }, { unique: true });
posTransactionSchema.index({ staffId: 1, createdAt: -1 });
posTransactionSchema.index({ customerId: 1, createdAt: -1 });
posTransactionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('POSTransaction', posTransactionSchema);