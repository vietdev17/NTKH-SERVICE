const express = require('express');
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin/Staff
router.get('/', protect, authorize('admin', 'staff'), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, customer, startDate, endDate } = req.query;

    let query = {};

    if (status) {
      query.status = status;
    }

    if (customer) {
      query.customerId = customer;
    }

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const orders = await Order.find(query)
      .populate('customerId', 'fullName email phone')
      .populate('shipperId', 'fullName phone')
      .populate('staffId', 'fullName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Order.countDocuments(query);

    res.status(200).json({
      success: true,
      count: orders.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: orders
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get customer orders
// @route   GET /api/orders/my-orders
// @access  Private
router.get('/my-orders', protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ customerId: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
router.get('/:id', protect, async (req, res, next) => {
  try {
    let query = { _id: req.params.id };

    // If user is not admin/staff, only show their own orders
    if (!['admin', 'staff'].includes(req.user.role)) {
      query.customer = req.user.id;
    }

    const order = await Order.findOne(query)
      .populate('customer', 'name email phone')
      .populate('items.product', 'name images')
      .populate('shipping.shipper', 'name phone')
      .populate('staff', 'name');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create order
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res, next) => {
  try {
    // Add customer info
    req.body.customer = req.user.id;
    req.body.customerInfo = {
      name: req.user.name,
      phone: req.user.phone,
      email: req.user.email
    };

    const order = await Order.create(req.body);

    // Populate data for response
    await order.populate('customer', 'name email phone');
    await order.populate('items.product', 'name images');

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin/Staff
router.put('/:id/status', protect, authorize('admin', 'staff'), async (req, res, next) => {
  try {
    const { status, notes } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status,
        ...(notes && { notes: { ...order.notes, internal: notes } })
      },
      { new: true, runValidators: true }
    ).populate('customer', 'name email phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;