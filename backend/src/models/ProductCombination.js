const mongoose = require('mongoose');

const productCombinationSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  sku: {
    type: String,
    required: true,
    unique: true
  },
  variantIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductVariant',
    required: true
  }],
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  costPrice: {
    type: Number,
    required: true,
    min: [0, 'Cost price cannot be negative']
  },
  stock: {
    type: Number,
    required: true,
    min: [0, 'Stock cannot be negative']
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
    alt: String,
    order: {
      type: Number,
      default: 0
    }
  }],
  barcode: String,
  weight: {
    type: Number,
    min: [0, 'Weight cannot be negative']
  },
  dimensions: {
    width: {
      type: Number,
      min: [0, 'Width cannot be negative']
    },
    height: {
      type: Number,
      min: [0, 'Height cannot be negative']
    },
    depth: {
      type: Number,
      min: [0, 'Depth cannot be negative']
    },
    length: {
      type: Number,
      min: [0, 'Length cannot be negative']
    }
  }
}, {
  timestamps: true
});

// Index for efficient queries
productCombinationSchema.index({ productId: 1 });
productCombinationSchema.index({ sku: 1 }, { unique: true });
productCombinationSchema.index({ variantIds: 1 });

// Validate that variantIds are unique per combination
productCombinationSchema.pre('save', function(next) {
  const uniqueVariantIds = [...new Set(this.variantIds.map(id => id.toString()))];
  if (uniqueVariantIds.length !== this.variantIds.length) {
    return next(new Error('Duplicate variants in combination'));
  }
  next();
});

module.exports = mongoose.model('ProductCombination', productCombinationSchema);