const express = require('express');
const Brand = require('../models/Brand');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all brands
// @route   GET /api/brands
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 20, isActive } = req.query;

    let query = {};

    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    const brands = await Brand.find(query)
      .sort({ name: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Brand.countDocuments(query);

    res.status(200).json({
      success: true,
      count: brands.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: brands
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single brand
// @route   GET /api/brands/:id
// @access  Public
router.get('/:id', async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    res.status(200).json({
      success: true,
      data: brand
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create brand
// @route   POST /api/brands
// @access  Private/Admin
router.post('/', protect, authorize('admin'), async (req, res, next) => {
  try {
    const brand = await Brand.create(req.body);

    res.status(201).json({
      success: true,
      data: brand
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update brand
// @route   PUT /api/brands/:id
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const brand = await Brand.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    res.status(200).json({
      success: true,
      data: brand
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete brand
// @route   DELETE /api/brands/:id
// @access  Private/Admin
router.delete('/:id', protect, authorize('admin'), async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({
        success: false,
        message: 'Brand not found'
      });
    }

    await brand.remove();

    res.status(200).json({
      success: true,
      message: 'Brand deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;