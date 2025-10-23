const mongoose = require('mongoose');

const stockTransactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['import', 'export', 'adjustment', 'return'],
    required: true
  },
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
  quantity: {
    type: Number,
    required: true
  },
  unitPrice: {
    type: Number,
    required: true,
    min: [0, 'Unit price cannot be negative']
  },
  totalPrice: {
    type: Number,
    required: true
  },
  reason: {
    type: String,
    required: [true, 'Please add reason for transaction']
  },
  referenceId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  },
  referenceType: {
    type: String,
    enum: ['order', 'purchase', 'adjustment', 'return'],
    default: 'adjustment'
  },
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot be more than 500 characters']
  }
}, {
  timestamps: true
});

// Index for efficient queries
stockTransactionSchema.index({ productId: 1, createdAt: -1 });
stockTransactionSchema.index({ type: 1, createdAt: -1 });
stockTransactionSchema.index({ staffId: 1, createdAt: -1 });
stockTransactionSchema.index({ referenceId: 1, referenceType: 1 });

// Validate that quantity and unitPrice calculate to totalPrice
stockTransactionSchema.pre('save', function(next) {
  const calculatedTotal = this.quantity * this.unitPrice;
  if (Math.abs(this.totalPrice - calculatedTotal) > 0.01) {
    this.totalPrice = calculatedTotal;
  }
  next();
});

module.exports = mongoose.model('StockTransaction', stockTransactionSchema);