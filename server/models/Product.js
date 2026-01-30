// models/Product.js
import mongoose from 'mongoose';
import slugify from 'slugify';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
      minlength: [2, 'Product name must be at least 2 characters']
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      index: true
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    shortDescription: {
      type: String,
      maxlength: [300, 'Short description cannot exceed 300 characters']
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
      max: [100000, 'Price cannot exceed 100000']
    },
    compareAtPrice: {
      type: Number,
      min: [0, 'Compare at price cannot be negative']
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: {
        values: [
          'Eau de Parfum',
          'Eau de Toilette',
          'Parfum Intense',
          'Cologne',
          'Body Mist',
          'Gift Set',
          'Limited Edition'
        ],
        message: '{VALUE} is not a valid category'
      }
    },
    collection: {
      type: String,
      enum: {
        values: [
          'Les Floraux',
          'Les Orientaux',
          'Les Boisés',
          'Les Frais',
          'Les Cuirés',
          'Signature',
          'Heritage',
          'Exclusive'
        ],
        message: '{VALUE} is not a valid collection'
      }
    },
    gender: {
      type: String,
      enum: {
        values: ['Men', 'Women', 'Unisex'],
        message: '{VALUE} is not a valid gender option'
      },
      default: 'Unisex'
    },
    sizes: [
      {
        size: {
          type: Number,
          required: true
        },
        unit: {
          type: String,
          enum: ['ml', 'oz'],
          default: 'ml'
        },
        price: {
          type: Number,
          required: true
        },
        sku: {
          type: String,
          required: true
        },
        stock: {
          type: Number,
          default: 0,
          min: [0, 'Stock cannot be negative']
        }
      }
    ],
    fragranceNotes: {
      top: [
        {
          type: String,
          trim: true
        }
      ],
      middle: [
        {
          type: String,
          trim: true
        }
      ],
      base: [
        {
          type: String,
          trim: true
        }
      ]
    },
    ingredients: {
      type: String,
      maxlength: [1000, 'Ingredients cannot exceed 1000 characters']
    },
    images: [
      {
        url: {
          type: String,
          required: true
        },
        alt: {
          type: String,
          default: ''
        },
        isPrimary: {
          type: Boolean,
          default: false
        }
      }
    ],
    thumbnail: {
      type: String,
      default: '/uploads/default-perfume.jpg'
    },
    rating: {
      average: {
        type: Number,
        default: 0,
        min: [0, 'Rating cannot be below 0'],
        max: [5, 'Rating cannot exceed 5']
      },
      count: {
        type: Number,
        default: 0
      }
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      default: 0,
      min: [0, 'Stock cannot be negative']
    },
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      uppercase: true,
      trim: true
    },
    barcode: {
      type: String,
      trim: true
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true
    },
    isNew: {
      type: Boolean,
      default: false
    },
    isBestseller: {
      type: Boolean,
      default: false
    },
    isLimitedEdition: {
      type: Boolean,
      default: false
    },
    launchDate: {
      type: Date
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true
      }
    ],
    metaTitle: {
      type: String,
      maxlength: [70, 'Meta title cannot exceed 70 characters']
    },
    metaDescription: {
      type: String,
      maxlength: [160, 'Meta description cannot exceed 160 characters']
    },
    weight: {
      value: {
        type: Number,
        min: 0
      },
      unit: {
        type: String,
        enum: ['g', 'kg', 'oz', 'lb'],
        default: 'g'
      }
    },
    dimensions: {
      length: { type: Number, min: 0 },
      width: { type: Number, min: 0 },
      height: { type: Number, min: 0 },
      unit: {
        type: String,
        enum: ['cm', 'in'],
        default: 'cm'
      }
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes for better query performance
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ price: 1 });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ 'rating.average': -1 });

// Virtual for checking if product is in stock
productSchema.virtual('inStock').get(function () {
  return this.stock > 0;
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function () {
  if (this.compareAtPrice && this.compareAtPrice > this.price) {
    return Math.round(((this.compareAtPrice - this.price) / this.compareAtPrice) * 100);
  }
  return 0;
});

// Pre-save middleware to create slug
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, {
      lower: true,
      strict: true,
      remove: /[*+~.()'"!:@]/g
    });
  }
  next();
});

// Pre-save middleware to set thumbnail from primary image
productSchema.pre('save', function (next) {
  if (this.images && this.images.length > 0) {
    const primaryImage = this.images.find(img => img.isPrimary);
    this.thumbnail = primaryImage ? primaryImage.url : this.images[0].url;
  }
  next();
});

// Static method to get products by category
productSchema.statics.getByCategory = function (category) {
  return this.find({ category, isActive: true }).sort({ createdAt: -1 });
};

// Static method to get featured products
productSchema.statics.getFeatured = function (limit = 6) {
  return this.find({ isFeatured: true, isActive: true })
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Static method to get bestsellers
productSchema.statics.getBestsellers = function (limit = 6) {
  return this.find({ isBestseller: true, isActive: true })
    .sort({ 'rating.average': -1 })
    .limit(limit);
};

// Static method to search products
productSchema.statics.search = function (query) {
  return this.find(
    { $text: { $search: query }, isActive: true },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });
};

// Instance method to update stock
productSchema.methods.updateStock = async function (quantity, operation = 'decrease') {
  if (operation === 'decrease') {
    if (this.stock < quantity) {
      throw new Error('Insufficient stock');
    }
    this.stock -= quantity;
  } else {
    this.stock += quantity;
  }
  return this.save();
};

// Instance method to calculate average rating
productSchema.methods.calculateAverageRating = async function (newRating) {
  const totalRatings = this.rating.count + 1;
  const newAverage = 
    (this.rating.average * this.rating.count + newRating) / totalRatings;
  
  this.rating.average = Math.round(newAverage * 10) / 10;
  this.rating.count = totalRatings;
  
  return this.save();
};

const Product = mongoose.model('Product', productSchema);

export default Product;