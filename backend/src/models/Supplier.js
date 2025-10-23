const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a supplier name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  code: {
    type: String,
    required: [true, 'Please add a supplier code'],
    unique: true,
    uppercase: true,
    index: true
  },
  contactPerson: {
    type: String,
    required: [true, 'Please add contact person name']
  },
  phone: {
    type: String,
    required: [true, 'Please add phone number'],
    match: [/^[0-9]{10,11}$/, 'Please add a valid phone number']
  },
  email: {
    type: String,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  address: {
    type: String,
    required: [true, 'Please add address']
  },
  taxCode: {
    type: String,
    default: null
  },
  website: {
    type: String,
    default: null
  },
  paymentTerms: {
    type: String,
    default: 'NET 30'
  },
  deliveryTime: {
    type: Number,
    default: 7,
    min: [1, 'Delivery time must be at least 1 day']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Supplier', supplierSchema);