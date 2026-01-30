// server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import hpp from 'hpp';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import colors from 'colors';

// Load environment variables
dotenv.config();

// Import database connection
import connectDB from './config/db.js';

// Import routes
import productRoutes from './routes/productRoutes.js';

// Import error middleware
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to database
connectDB();

// Initialize express app
const app = express();

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Sanitize data - prevent NoSQL injection
app.use(mongoSanitize());

// Prevent HTTP Parameter Pollution
app.use(hpp({
  whitelist: ['price', 'category', 'rating', 'size']
}));

// Enable CORS
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://yourdomain.com' 
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 10) * 60 * 1000, // 10 minutes
  max: process.env.RATE_LIMIT_MAX || 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.'
  }
});
app.use('/api', limiter);

// Development logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API Routes
const API_VERSION = process.env.API_VERSION || 'v1';

app.use(`/api/${API_VERSION}/products`, productRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Élysée Perfume API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
});

// API documentation route
app.get('/api', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Élysée Perfume API',
    version: API_VERSION,
    endpoints: {
      products: `/api/${API_VERSION}/products`,
      health: '/api/health'
    },
    documentation: {
      getAllProducts: `GET /api/${API_VERSION}/products`,
      getProduct: `GET /api/${API_VERSION}/products/:id`,
      createProduct: `POST /api/${API_VERSION}/products`,
      updateProduct: `PUT /api/${API_VERSION}/products/:id`,
      deleteProduct: `DELETE /api/${API_VERSION}/products/:id`,
      uploadImage: `POST /api/${API_VERSION}/products/:id/image`,
      getProductsByCategory: `GET /api/${API_VERSION}/products/category/:category`,
      getFeaturedProducts: `GET /api/${API_VERSION}/products/featured`,
      searchProducts: `GET /api/${API_VERSION}/products/search?q=query`
    }
  });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`\n${'═'.repeat(60)}`.cyan);
  console.log(`  Élysée Perfume API Server`.bold.white);
  console.log(`${'═'.repeat(60)}`.cyan);
  console.log(`  Environment: ${process.env.NODE_ENV}`.yellow);
  console.log(`  Port: ${PORT}`.yellow);
  console.log(`  API: http://localhost:${PORT}/api/${API_VERSION}`.green);
  console.log(`${'═'.repeat(60)}\n`.cyan);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.log(`Error: ${err.message}`.red);
  server.close(() => process.exit(1));
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log(`Error: ${err.message}`.red);
  process.exit(1);
});

export default app;