// routes/productRoutes.js
import express from 'express';
import {
  getProducts,
  getProduct,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  deactivateProduct,
  activateProduct,
  getProductsByCategory,
  getProductsByCollection,
  getFeaturedProducts,
  getBestsellerProducts,
  getNewArrivals,
  searchProducts,
  updateStock,
  getProductStats,
  bulkUpdateProducts,
  bulkDeleteProducts
} from '../controllers/productController.js';
import { uploadSingle, uploadMultiple } from '../middleware/uploadMiddleware.js';
import asyncHandler from '../middleware/asyncHandler.js';
import Product from '../models/Product.js';

const router = express.Router();

// Public routes
router.get('/search', searchProducts);
router.get('/featured', getFeaturedProducts);
router.get('/bestsellers', getBestsellerProducts);
router.get('/new-arrivals', getNewArrivals);
router.get('/category/:category', getProductsByCategory);
router.get('/collection/:collection', getProductsByCollection);
router.get('/slug/:slug', getProductBySlug);
router.get('/stats', getProductStats);

// CRUD routes
router.route('/')
  .get(getProducts)
  .post(createProduct);

router.route('/bulk-update')
  .patch(bulkUpdateProducts);

router.route('/bulk-delete')
  .delete(bulkDeleteProducts);

router.route('/:id')
  .get(getProduct)
  .put(updateProduct)
  .delete(deleteProduct);

router.patch('/:id/deactivate', deactivateProduct);
router.patch('/:id/activate', activateProduct);
router.patch('/:id/stock', updateStock);

// Image upload routes
router.post('/:id/image', uploadSingle, asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (!req.file) {
    res.status(400);
    throw new Error('Please upload an image');
  }

  const imageUrl = `/uploads/${req.file.filename}`;

  product.images.push({
    url: imageUrl,
    alt: product.name,
    isPrimary: product.images.length === 0
  });

  if (product.images.length === 1) {
    product.thumbnail = imageUrl;
  }

  await product.save();

  res.status(200).json({
    success: true,
    message: 'Image uploaded successfully',
    data: {
      imageUrl,
      product
    }
  });
}));

router.post('/:id/images', uploadMultiple, asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (!req.files || req.files.length === 0) {
    res.status(400);
    throw new Error('Please upload at least one image');
  }

  const newImages = req.files.map((file, index) => ({
    url: `/uploads/${file.filename}`,
    alt: `${product.name} - Image ${product.images.length + index + 1}`,
    isPrimary: product.images.length === 0 && index === 0
  }));

  product.images.push(...newImages);

  if (!product.thumbnail && newImages.length > 0) {
    product.thumbnail = newImages[0].url;
  }

  await product.save();

  res.status(200).json({
    success: true,
    message: `${newImages.length} images uploaded successfully`,
    data: {
      images: newImages,
      product
    }
  });
}));

// Delete image from product
router.delete('/:id/image/:imageId', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const imageIndex = product.images.findIndex(
    img => img._id.toString() === req.params.imageId
  );

  if (imageIndex === -1) {
    res.status(404);
    throw new Error('Image not found');
  }

  const wassPrimary = product.images[imageIndex].isPrimary;
  product.images.splice(imageIndex, 1);

  // If deleted image was primary, set first remaining image as primary
  if (wassPrimary && product.images.length > 0) {
    product.images[0].isPrimary = true;
    product.thumbnail = product.images[0].url;
  } else if (product.images.length === 0) {
    product.thumbnail = '/uploads/default-perfume.jpg';
  }

  await product.save();

  res.status(200).json({
    success: true,
    message: 'Image deleted successfully',
    data: product
  });
}));

// Set primary image
router.patch('/:id/image/:imageId/primary', asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Reset all images to non-primary
  product.images.forEach(img => {
    img.isPrimary = false;
  });

  // Find and set the new primary image
  const image = product.images.find(
    img => img._id.toString() === req.params.imageId
  );

  if (!image) {
    res.status(404);
    throw new Error('Image not found');
  }

  image.isPrimary = true;
  product.thumbnail = image.url;

  await product.save();

  res.status(200).json({
    success: true,
    message: 'Primary image updated successfully',
    data: product
  });
}));

export default router;