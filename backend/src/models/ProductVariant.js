const mongoose = require('mongoose');

const productVariantSchema = new mongoose.Schema({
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
  variantType: {
    type: String,
    enum: ['color', 'size', 'material'],
    required: true
  },
  variantValue: {
    type: String,
    required: true
  },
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
  isActive: {
    type: Boolean,
    default: true
  },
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
productVariantSchema.index({ productId: 1 });
productVariantSchema.index({ sku: 1 }, { unique: true });
productVariantSchema.index({ variantType: 1, variantValue: 1 });

module.exports = mongoose.model('ProductVariant', productVariantSchema);