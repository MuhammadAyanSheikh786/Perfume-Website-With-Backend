// controllers/productController.js
import Product from '../models/Product.js';
import asyncHandler from '../middleware/asyncHandler.js';
import ApiFeatures from '../utils/ApiFeatures.js';

// @desc    Get all products
// @route   GET /api/v1/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  // Copy query
  const queryObj = { ...req.query };
  
  // Fields to exclude from filtering
  const excludeFields = ['page', 'sort', 'limit', 'fields', 'search'];
  excludeFields.forEach(field => delete queryObj[field]);

  // Base query - only active products for public
  let query = Product.find({ isActive: true, ...queryObj });

  // Search functionality
  if (req.query.search) {
    const searchRegex = new RegExp(req.query.search, 'i');
    query = query.find({
      $or: [
        { name: searchRegex },
        { description: searchRegex },
        { category: searchRegex },
        { tags: { $in: [searchRegex] } }
      ]
    });
  }

  // Sorting
  if (req.query.sort) {
    const sortBy = req.query.sort.split(',').join(' ');
    query = query.sort(sortBy);
  } else {
    query = query.sort('-createdAt');
  }

  // Field selection
  if (req.query.fields) {
    const fields = req.query.fields.split(',').join(' ');
    query = query.select(fields);
  } else {
    query = query.select('-__v');
  }

  // Pagination
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 12;
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const total = await Product.countDocuments({ isActive: true });

  query = query.skip(startIndex).limit(limit);

  // Execute query
  const products = await query;

  // Pagination result
  const pagination = {
    current: page,
    limit,
    total,
    pages: Math.ceil(total / limit)
  };

  if (endIndex < total) {
    pagination.next = page + 1;
  }

  if (startIndex > 0) {
    pagination.prev = page - 1;
  }

  res.status(200).json({
    success: true,
    count: products.length,
    pagination,
    data: products
  });
});

// @desc    Get single product
// @route   GET /api/v1/products/:id
// @access  Public
export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json({
    success: true,
    data: product
  });
});

// @desc    Get product by slug
// @route   GET /api/v1/products/slug/:slug
// @access  Public
export const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ 
    slug: req.params.slug, 
    isActive: true 
  });

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.status(200).json({
    success: true,
    data: product
  });
});

// @desc    Create new product
// @route   POST /api/v1/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  // Validate required fields
  const { name, description, price, category, stock, sku } = req.body;

  if (!name || !description || !price || !category || !sku) {
    res.status(400);
    throw new Error('Please provide all required fields: name, description, price, category, sku');
  }

  // Check if SKU already exists
  const existingSku = await Product.findOne({ sku: sku.toUpperCase() });
  if (existingSku) {
    res.status(400);
    throw new Error('Product with this SKU already exists');
  }

  // Create product
  const product = await Product.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: product
  });
});

// @desc    Update product
// @route   PUT /api/v1/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check if updating SKU and if it already exists
  if (req.body.sku && req.body.sku !== product.sku) {
    const existingSku = await Product.findOne({ 
      sku: req.body.sku.toUpperCase(),
      _id: { $ne: req.params.id }
    });
    if (existingSku) {
      res.status(400);
      throw new Error('Product with this SKU already exists');
    }
  }

  // Update product
  product = await Product.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updatedAt: Date.now() },
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    message: 'Product updated successfully',
    data: product
  });
});

// @desc    Delete product
// @route   DELETE /api/v1/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await Product.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
    data: {}
  });
});

// @desc    Soft delete product (deactivate)
// @route   PATCH /api/v1/products/:id/deactivate
// @access  Private/Admin
export const deactivateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  product.isActive = false;
  await product.save();

  res.status(200).json({
    success: true,
    message: 'Product deactivated successfully',
    data: product
  });
});

// @desc    Activate product
// @route   PATCH /api/v1/products/:id/activate
// @access  Private/Admin
export const activateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  product.isActive = true;
  await product.save();

  res.status(200).json({
    success: true,
    message: 'Product activated successfully',
    data: product
  });
});

// @desc    Get products by category
// @route   GET /api/v1/products/category/:category
// @access  Public
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 12;
  const startIndex = (page - 1) * limit;

  const category = req.params.category.replace(/-/g, ' ');
  
  const total = await Product.countDocuments({ 
    category: new RegExp(category, 'i'),
    isActive: true 
  });

  const products = await Product.find({ 
    category: new RegExp(category, 'i'),
    isActive: true 
  })
    .sort('-createdAt')
    .skip(startIndex)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: products.length,
    pagination: {
      current: page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    },
    data: products
  });
});

// @desc    Get products by collection
// @route   GET /api/v1/products/collection/:collection
// @access  Public
export const getProductsByCollection = asyncHandler(async (req, res) => {
  const collection = req.params.collection.replace(/-/g, ' ');
  
  const products = await Product.find({ 
    collection: new RegExp(collection, 'i'),
    isActive: true 
  }).sort('-createdAt');

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get featured products
// @route   GET /api/v1/products/featured
// @access  Public
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 6;
  
  const products = await Product.getFeatured(limit);

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get bestseller products
// @route   GET /api/v1/products/bestsellers
// @access  Public
export const getBestsellerProducts = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 6;
  
  const products = await Product.getBestsellers(limit);

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Get new arrivals
// @route   GET /api/v1/products/new-arrivals
// @access  Public
export const getNewArrivals = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit, 10) || 6;
  
  const products = await Product.find({ 
    isNew: true, 
    isActive: true 
  })
    .sort('-createdAt')
    .limit(limit);

  res.status(200).json({
    success: true,
    count: products.length,
    data: products
  });
});

// @desc    Search products
// @route   GET /api/v1/products/search
// @access  Public
export const searchProducts = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    res.status(400);
    throw new Error('Please provide a search query');
  }

  const products = await Product.search(q);

  res.status(200).json({
    success: true,
    count: products.length,
    query: q,
    data: products
  });
});

// @desc    Update product stock
// @route   PATCH /api/v1/products/:id/stock
// @access  Private/Admin
export const updateStock = asyncHandler(async (req, res) => {
  const { quantity, operation } = req.body;

  if (quantity === undefined || !operation) {
    res.status(400);
    throw new Error('Please provide quantity and operation (increase/decrease)');
  }

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.updateStock(quantity, operation);

  res.status(200).json({
    success: true,
    message: 'Stock updated successfully',
    data: {
      productId: product._id,
      name: product.name,
      stock: product.stock
    }
  });
});

// @desc    Get product statistics
// @route   GET /api/v1/products/stats
// @access  Private/Admin
export const getProductStats = asyncHandler(async (req, res) => {
  const stats = await Product.aggregate([
    {
      $facet: {
        totalProducts: [{ $count: 'count' }],
        activeProducts: [
          { $match: { isActive: true } },
          { $count: 'count' }
        ],
        outOfStock: [
          { $match: { stock: 0 } },
          { $count: 'count' }
        ],
        lowStock: [
          { $match: { stock: { $gt: 0, $lte: 10 } } },
          { $count: 'count' }
        ],
        byCategory: [
          { $group: { _id: '$category', count: { $sum: 1 } } },
          { $sort: { count: -1 } }
        ],
        byCollection: [
          { $match: { collection: { $exists: true, $ne: null } } },
          { $group: { _id: '$collection', count: { $sum: 1 } } },
          { $sort: { count: -1 } }
        ],
        priceRange: [
          {
            $group: {
              _id: null,
              minPrice: { $min: '$price' },
              maxPrice: { $max: '$price' },
              avgPrice: { $avg: '$price' }
            }
          }
        ],
        topRated: [
          { $match: { isActive: true, 'rating.count': { $gt: 0 } } },
          { $sort: { 'rating.average': -1 } },
          { $limit: 5 },
          { $project: { name: 1, rating: 1 } }
        ]
      }
    }
  ]);

  const formattedStats = {
    totalProducts: stats[0].totalProducts[0]?.count || 0,
    activeProducts: stats[0].activeProducts[0]?.count || 0,
    outOfStock: stats[0].outOfStock[0]?.count || 0,
    lowStock: stats[0].lowStock[0]?.count || 0,
    byCategory: stats[0].byCategory,
    byCollection: stats[0].byCollection,
    priceRange: stats[0].priceRange[0] || { minPrice: 0, maxPrice: 0, avgPrice: 0 },
    topRated: stats[0].topRated
  };

  res.status(200).json({
    success: true,
    data: formattedStats
  });
});

// @desc    Bulk update products
// @route   PATCH /api/v1/products/bulk-update
// @access  Private/Admin
export const bulkUpdateProducts = asyncHandler(async (req, res) => {
  const { productIds, updateData } = req.body;

  if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
    res.status(400);
    throw new Error('Please provide an array of product IDs');
  }

  if (!updateData || Object.keys(updateData).length === 0) {
    res.status(400);
    throw new Error('Please provide update data');
  }

  const result = await Product.updateMany(
    { _id: { $in: productIds } },
    { $set: updateData }
  );

  res.status(200).json({
    success: true,
    message: `${result.modifiedCount} products updated successfully`,
    data: {
      matched: result.matchedCount,
      modified: result.modifiedCount
    }
  });
});

// @desc    Bulk delete products
// @route   DELETE /api/v1/products/bulk-delete
// @access  Private/Admin
export const bulkDeleteProducts = asyncHandler(async (req, res) => {
  const { productIds } = req.body;

  if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
    res.status(400);
    throw new Error('Please provide an array of product IDs');
  }

  const result = await Product.deleteMany({ _id: { $in: productIds } });

  res.status(200).json({
    success: true,
    message: `${result.deletedCount} products deleted successfully`,
    data: {
      deleted: result.deletedCount
    }
  });
});