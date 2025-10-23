const mongoose = require('mongoose');

const warrantyCardSchema = new mongoose.Schema({
  warrantyCode: {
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
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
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
  serialNumber: {
    type: String,
    required: [true, 'Please add serial number']
  },
  purchaseDate: {
    type: Date,
    required: true
  },
  warrantyPeriod: {
    type: Number,
    required: true,
    min: [1, 'Warranty period must be at least 1 month']
  },
  expiryDate: {
    type: Date,
    required: true
  },
  warrantyType: {
    type: String,
    enum: ['standard', 'extended', 'premium'],
    default: 'standard'
  },
  terms: {
    type: String,
    required: [true, 'Please add warranty terms']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['product', 'receipt', 'serial'],
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Generate warranty code before saving
warrantyCardSchema.pre('save', function(next) {
  if (this.isNew && !this.warrantyCode) {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    this.warrantyCode = `WR${year}${random}`;
  }
  next();
});

// Calculate expiry date based on purchase date and warranty period
warrantyCardSchema.pre('save', function(next) {
  if (this.isModified('purchaseDate') || this.isModified('warrantyPeriod')) {
    const expiryDate = new Date(this.purchaseDate);
    expiryDate.setMonth(expiryDate.getMonth() + this.warrantyPeriod);
    this.expiryDate = expiryDate;
  }
  next();
});

// Index for efficient queries
warrantyCardSchema.index({ warrantyCode: 1 }, { unique: true });
warrantyCardSchema.index({ customerId: 1 });
warrantyCardSchema.index({ productId: 1 });
warrantyCardSchema.index({ serialNumber: 1 });
warrantyCardSchema.index({ expiryDate: 1 });

module.exports = mongoose.model('WarrantyCard', warrantyCardSchema);