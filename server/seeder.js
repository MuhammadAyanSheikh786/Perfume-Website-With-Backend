// seeder.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import Product from './models/Product.js';
import connectDB from './config/db.js';

dotenv.config();

// Sample products data
const products = [
  {
    name: 'Noir Absolu',
    description: 'A bold statement of elegance and mystery. Noir Absolu opens with an intoxicating blend of black pepper and cardamom, leading to a heart of dark rose and violet. The base notes of oud, leather, and musk create a lasting impression of sophistication.',
    shortDescription: 'A bold statement of elegance and mystery',
    price: 285,
    compareAtPrice: 320,
    category: 'Eau de Parfum',
    collection: 'Les Orientaux',
    gender: 'Unisex',
    sizes: [
      { size: 30, unit: 'ml', price: 145, sku: 'NA-30ML', stock: 50 },
      { size: 50, unit: 'ml', price: 215, sku: 'NA-50ML', stock: 35 },
      { size: 100, unit: 'ml', price: 285, sku: 'NA-100ML', stock: 25 }
    ],
    fragranceNotes: {
      top: ['Black Pepper', 'Cardamom', 'Bergamot'],
      middle: ['Dark Rose', 'Violet', 'Saffron'],
      base: ['Oud', 'Leather', 'Musk', 'Sandalwood']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800',
        alt: 'Noir Absolu Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800',
    stock: 110,
    sku: 'NOIR-ABS-001',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: true,
    rating: { average: 4.8, count: 156 },
    tags: ['oriental', 'oud', 'luxury', 'evening', 'bold']
  },
  {
    name: 'Rose Impériale',
    description: 'The essence of timeless femininity captured in a bottle. Rose Impériale celebrates the queen of flowers with Bulgarian rose, Turkish rose absolute, and delicate peony. Warm notes of amber and vanilla create an unforgettable trail.',
    shortDescription: 'The essence of timeless femininity',
    price: 320,
    category: 'Eau de Parfum',
    collection: 'Les Floraux',
    gender: 'Women',
    sizes: [
      { size: 30, unit: 'ml', price: 165, sku: 'RI-30ML', stock: 45 },
      { size: 50, unit: 'ml', price: 240, sku: 'RI-50ML', stock: 30 },
      { size: 100, unit: 'ml', price: 320, sku: 'RI-100ML', stock: 20 }
    ],
    fragranceNotes: {
      top: ['Pink Pepper', 'Bergamot', 'Lychee'],
      middle: ['Bulgarian Rose', 'Turkish Rose', 'Peony'],
      base: ['Amber', 'Vanilla', 'White Musk', 'Cashmeran']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800',
        alt: 'Rose Impériale Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=800',
    stock: 95,
    sku: 'ROSE-IMP-001',
    isActive: true,
    isFeatured: true,
    isNew: false,
    isBestseller: true,
    rating: { average: 4.9, count: 234 },
    tags: ['floral', 'rose', 'romantic', 'feminine', 'elegant']
  },
  {
    name: 'Oud Royal',
    description: 'A majestic journey through Arabian nights. Oud Royal features the finest Laotian oud, enriched with precious saffron and Bulgarian rose. The deep base of sandalwood and amber creates an opulent and long-lasting fragrance.',
    shortDescription: 'A majestic journey through Arabian nights',
    price: 450,
    compareAtPrice: 500,
    category: 'Parfum Intense',
    collection: 'Les Orientaux',
    gender: 'Unisex',
    sizes: [
      { size: 30, unit: 'ml', price: 250, sku: 'OR-30ML', stock: 25 },
      { size: 50, unit: 'ml', price: 350, sku: 'OR-50ML', stock: 20 },
      { size: 100, unit: 'ml', price: 450, sku: 'OR-100ML', stock: 15 }
    ],
    fragranceNotes: {
      top: ['Saffron', 'Cinnamon', 'Nutmeg'],
      middle: ['Laotian Oud', 'Bulgarian Rose', 'Jasmine'],
      base: ['Sandalwood', 'Amber', 'Musk', 'Benzoin']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=800',
        alt: 'Oud Royal Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=800',
    stock: 60,
    sku: 'OUD-ROY-001',
    isActive: true,
    isFeatured: true,
    isNew: false,
    isBestseller: false,
    isLimitedEdition: true,
    rating: { average: 4.7, count: 89 },
    tags: ['oud', 'oriental', 'luxury', 'intense', 'exclusive']
  },
  {
    name: 'Ambre Sacrée',
    description: 'A sacred amber composition that transcends time. This luxurious fragrance opens with warm spices and leads to a heart of labdanum and benzoin. The base of amber, vanilla, and precious woods creates an intimate embrace.',
    shortDescription: 'A sacred amber composition that transcends time',
    price: 295,
    category: 'Eau de Parfum',
    collection: 'Les Orientaux',
    gender: 'Unisex',
    sizes: [
      { size: 30, unit: 'ml', price: 155, sku: 'AS-30ML', stock: 40 },
      { size: 50, unit: 'ml', price: 225, sku: 'AS-50ML', stock: 30 },
      { size: 100, unit: 'ml', price: 295, sku: 'AS-100ML', stock: 25 }
    ],
    fragranceNotes: {
      top: ['Cinnamon', 'Cardamom', 'Orange Blossom'],
      middle: ['Labdanum', 'Benzoin', 'Incense'],
      base: ['Amber', 'Vanilla', 'Sandalwood', 'Tonka Bean']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?q=80&w=800',
        alt: 'Ambre Sacrée Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?q=80&w=800',
    stock: 95,
    sku: 'AMB-SAC-001',
    isActive: true,
    isFeatured: false,
    isNew: true,
    isBestseller: false,
    rating: { average: 4.6, count: 67 },
    tags: ['amber', 'oriental', 'warm', 'cozy', 'sensual']
  },
  {
    name: 'Jasmin Nocturne',
    description: 'A midnight garden blooming with intoxicating jasmine. This enchanting fragrance captures the essence of jasmine at its most potent, enhanced by tuberose and ylang-ylang. A base of white musk and cedarwood adds mystery.',
    shortDescription: 'A midnight garden blooming with intoxicating jasmine',
    price: 275,
    category: 'Eau de Parfum',
    collection: 'Les Floraux',
    gender: 'Women',
    sizes: [
      { size: 30, unit: 'ml', price: 140, sku: 'JN-30ML', stock: 55 },
      { size: 50, unit: 'ml', price: 205, sku: 'JN-50ML', stock: 40 },
      { size: 100, unit: 'ml', price: 275, sku: 'JN-100ML', stock: 30 }
    ],
    fragranceNotes: {
      top: ['Green Notes', 'Bergamot', 'Neroli'],
      middle: ['Jasmine Sambac', 'Tuberose', 'Ylang-Ylang'],
      base: ['White Musk', 'Cedarwood', 'Sandalwood']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=800',
        alt: 'Jasmin Nocturne Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?q=80&w=800',
    stock: 125,
    sku: 'JAS-NOC-001',
    isActive: true,
    isFeatured: true,
    isNew: false,
    isBestseller: false,
    rating: { average: 4.5, count: 112 },
    tags: ['floral', 'jasmine', 'night', 'seductive', 'feminine']
  },
  {
    name: 'Vétivier Sublime',
    description: 'The ultimate expression of refined masculinity. Vétivier Sublime showcases the finest Haitian vetiver, complemented by fresh citrus and aromatic herbs. The base of leather and oakmoss creates timeless sophistication.',
    shortDescription: 'The ultimate expression of refined masculinity',
    price: 195,
    category: 'Eau de Toilette',
    collection: 'Les Boisés',
    gender: 'Men',
    sizes: [
      { size: 50, unit: 'ml', price: 145, sku: 'VS-50ML', stock: 60 },
      { size: 100, unit: 'ml', price: 195, sku: 'VS-100ML', stock: 45 },
      { size: 200, unit: 'ml', price: 280, sku: 'VS-200ML', stock: 20 }
    ],
    fragranceNotes: {
      top: ['Grapefruit', 'Lemon', 'Basil'],
      middle: ['Haitian Vetiver', 'Geranium', 'Nutmeg'],
      base: ['Leather', 'Oakmoss', 'Cedar', 'Amber']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800',
        alt: 'Vétivier Sublime Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=800',
    stock: 125,
    sku: 'VET-SUB-001',
    isActive: true,
    isFeatured: false,
    isNew: false,
    isBestseller: true,
    rating: { average: 4.4, count: 98 },
    tags: ['vetiver', 'woody', 'masculine', 'fresh', 'classic']
  },
  {
    name: 'Iris Élégance',
    description: 'A sophisticated iris composition for the discerning connoisseur. This powdery floral features precious Florentine iris, enhanced by violet and mimosa. The creamy base of white musk and blonde woods creates pure elegance.',
    shortDescription: 'A sophisticated iris composition for the discerning connoisseur',
    price: 340,
    category: 'Eau de Parfum',
    collection: 'Les Floraux',
    gender: 'Women',
    sizes: [
      { size: 30, unit: 'ml', price: 180, sku: 'IE-30ML', stock: 30 },
      { size: 50, unit: 'ml', price: 260, sku: 'IE-50ML', stock: 25 },
      { size: 100, unit: 'ml', price: 340, sku: 'IE-100ML', stock: 15 }
    ],
    fragranceNotes: {
      top: ['Pink Pepper', 'Mandarin', 'Violet Leaves'],
      middle: ['Florentine Iris', 'Violet', 'Mimosa'],
      base: ['White Musk', 'Blonde Woods', 'Cashmere']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800',
        alt: 'Iris Élégance Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800',
    stock: 70,
    sku: 'IRIS-ELE-001',
    isActive: true,
    isFeatured: true,
    isNew: true,
    isBestseller: false,
    rating: { average: 4.7, count: 45 },
    tags: ['iris', 'powdery', 'elegant', 'sophisticated', 'feminine']
  },
  {
    name: 'Bois Précieux',
    description: 'A precious wood composition of exceptional quality. This masculine fragrance layers rare sandalwood, aged cedarwood, and smoky guaiac wood. Notes of leather and tobacco add depth and character.',
    shortDescription: 'A precious wood composition of exceptional quality',
    price: 385,
    category: 'Parfum Intense',
    collection: 'Les Boisés',
    gender: 'Men',
    sizes: [
      { size: 30, unit: 'ml', price: 195, sku: 'BP-30ML', stock: 35 },
      { size: 50, unit: 'ml', price: 290, sku: 'BP-50ML', stock: 25 },
      { size: 100, unit: 'ml', price: 385, sku: 'BP-100ML', stock: 20 }
    ],
    fragranceNotes: {
      top: ['Black Pepper', 'Cardamom', 'Elemi'],
      middle: ['Guaiac Wood', 'Cypress', 'Cedarwood'],
      base: ['Sandalwood', 'Leather', 'Tobacco', 'Vetiver']
    },
    images: [
      {
        url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800',
        alt: 'Bois Précieux Perfume',
        isPrimary: true
      }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800',
    stock: 80,
    sku: 'BOIS-PRE-001',
    isActive: true,
    isFeatured: false,
    isNew: false,
    isBestseller: false,
    rating: { average: 4.6, count: 78 },
    tags: ['woody', 'masculine', 'leather', 'intense', 'sophisticated']
  }
];

// Import data
const importData = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await Product.deleteMany();
    console.log('Data Destroyed!'.red.inverse);
    
    // Insert sample data
    await Product.insertMany(products);
    console.log('Data Imported!'.green.inverse);
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`.red);
    process.exit(1);
  }
};

// Destroy data
const destroyData = async () => {
  try {
    await connectDB();
    
    await Product.deleteMany();
    console.log('Data Destroyed!'.red.inverse);
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`.red);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}