const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true,
    maxlength: [200, 'Name cannot be more than 200 characters']
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    index: true
  },
  description: {
    type: String,
    required: [true, 'Please add a product description'],
    maxlength: [5000, 'Description cannot be more than 5000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [500, 'Short description cannot be more than 500 characters']
  },
  sku: {
    type: String,
    required: [true, 'Please add a SKU'],
    unique: true,
    uppercase: true,
    index: true
  },
  barcode: {
    type: String,
    default: null
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Please select a category']
  },
  brandId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
    default: null
  },
  supplierId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    default: null
  },
  tags: [String],
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isMain: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  }],
  specifications: {
    material: String,
    style: String,
    origin: String,
    warranty: {
      type: Number,
      default: 0
    },
    weight: {
      type: Number,
      min: [0, 'Weight cannot be negative']
    },
    dimensions: {
      type: {
        type: String,
        enum: ['cabinet', 'chair', 'table', 'bed']
      },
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
    },
    customFields: {
      type: Map,
      of: mongoose.Schema.Types.Mixed
    }
  },
  basePrice: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price cannot be negative']
  },
  costPrice: {
    type: Number,
    required: [true, 'Please add cost price'],
    min: [0, 'Cost price cannot be negative']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isNew: {
    type: Boolean,
    default: true
  },
  stockTracking: {
    type: Boolean,
    default: true
  },
  allowPreorder: {
    type: Boolean,
    default: false
  },
  preorderDays: {
    type: Number,
    min: [0, 'Preorder days cannot be negative'],
    default: 0
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  totalStock: {
    type: Number,
    default: 0
  },
  minStockAlert: {
    type: Number,
    default: 5
  },
  soldCount: {
    type: Number,
    default: 0
  },
  viewCount: {
    type: Number,
    default: 0
  },
  rating: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Generate slug before saving
productSchema.pre('save', function(next) {
  if (this.isModified('name') || this.isNew) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

// Calculate total stock
productSchema.pre('save', function(next) {
  this.totalStock = this.variants.reduce((total, variant) => {
    return total + variant.sizes.reduce((variantTotal, size) => {
      return variantTotal + size.stock;
    }, 0);
  }, 0);

  this.isOutOfStock = this.totalStock === 0;
  next();
});

// Get price range
productSchema.methods.getPriceRange = function() {
  let minPrice = Infinity;
  let maxPrice = 0;

  this.variants.forEach(variant => {
    variant.sizes.forEach(size => {
      const price = size.salePrice || size.price;
      minPrice = Math.min(minPrice, price);
      maxPrice = Math.max(maxPrice, price);
    });
  });

  return {
    min: minPrice === Infinity ? 0 : minPrice,
    max: maxPrice
  };
};

// Check if product is in stock
productSchema.methods.isInStock = function(colorName, sizeDimensions) {
  const variant = this.variants.find(v => v.color.name === colorName);
  if (!variant) return false;

  return variant.sizes.some(size => {
    if (sizeDimensions) {
      return JSON.stringify(size.dimensions) === JSON.stringify(sizeDimensions) && size.stock > 0;
    }
    return size.stock > 0;
  });
};

module.exports = mongoose.model('Product', productSchema);