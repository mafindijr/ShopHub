const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Mock data for demo when MongoDB is not available
const mockProducts = [
  {
    _id: '1',
    name: 'Premium Wireless Headphones',
    slug: 'premium-wireless-headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
    price: 149.99,
    originalPrice: 199.99,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'],
    category: 'Electronics',
    stock: 50,
    rating: 4.5,
    numReviews: 128,
    featured: true,
    brand: 'SoundMax'
  },
  {
    _id: '2',
    name: 'Smart Watch Pro',
    slug: 'smart-watch-pro',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Water-resistant and compatible with all smartphones.',
    price: 299.99,
    originalPrice: 349.99,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'],
    category: 'Electronics',
    stock: 30,
    rating: 4.8,
    numReviews: 256,
    featured: true,
    brand: 'TechWear'
  },
  {
    _id: '3',
    name: 'Premium Leather Jacket',
    slug: 'premium-leather-jacket',
    description: 'Genuine leather jacket with modern fit. Features high-quality stitching, multiple pockets, and timeless design.',
    price: 189.99,
    originalPrice: 249.99,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600'],
    category: 'Clothing',
    stock: 25,
    rating: 4.6,
    numReviews: 89,
    featured: true,
    brand: 'UrbanStyle'
  },
  {
    _id: '4',
    name: 'Running Shoes Elite',
    slug: 'running-shoes-elite',
    description: 'Lightweight running shoes with advanced cushioning technology. Breathable mesh upper and durable outsole for maximum performance.',
    price: 129.99,
    originalPrice: 159.99,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'],
    category: 'Sports',
    stock: 100,
    rating: 4.7,
    numReviews: 342,
    featured: true,
    brand: 'SportX'
  },
  {
    _id: '5',
    name: 'Organic Green Tea Collection',
    slug: 'organic-green-tea-collection',
    description: 'Premium organic green tea collection from Japan. Includes 5 different varieties in elegant packaging. Perfect gift for tea enthusiasts.',
    price: 45.99,
    originalPrice: 59.99,
    images: ['https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600'],
    category: 'Food',
    stock: 75,
    rating: 4.4,
    numReviews: 67,
    featured: false,
    brand: 'TeaMasters'
  },
  {
    _id: '6',
    name: 'Designer Sunglasses',
    slug: 'designer-sunglasses',
    description: 'Stylish sunglasses with UV400 protection. Lightweight frame with polarized lenses for ultimate eye protection.',
    price: 89.99,
    originalPrice: 120.00,
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600'],
    category: 'Clothing',
    stock: 60,
    rating: 4.3,
    numReviews: 156,
    featured: false,
    brand: 'SunStyle'
  },
  {
    _id: '7',
    name: 'Smart Home Security Camera',
    slug: 'smart-home-security-camera',
    description: 'Smart indoor security camera with night vision, two-way audio, and mobile app integration. 1080p HD quality.',
    price: 79.99,
    originalPrice: 99.99,
    images: ['https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=600'],
    category: 'Electronics',
    stock: 45,
    rating: 4.5,
    numReviews: 203,
    featured: false,
    brand: 'SecureHome'
  },
  {
    _id: '8',
    name: 'Yoga Mat Premium',
    slug: 'yoga-mat-premium',
    description: 'Extra-thick yoga mat with non-slip surface. Eco-friendly material with carrying strap included.',
    price: 39.99,
    originalPrice: 49.99,
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600'],
    category: 'Sports',
    stock: 120,
    rating: 4.6,
    numReviews: 189,
    featured: false,
    brand: 'ZenFit'
  },
  {
    _id: '9',
    name: 'Luxury Skincare Set',
    slug: 'luxury-skincare-set',
    description: 'Complete skincare set with cleanser, toner, serum, and moisturizer. All-natural ingredients for all skin types.',
    price: 79.99,
    originalPrice: 99.99,
    images: ['https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600'],
    category: 'Beauty',
    stock: 55,
    rating: 4.7,
    numReviews: 278,
    featured: true,
    brand: 'GlowCare'
  },
  {
    _id: '10',
    name: 'True Wireless Earbuds',
    slug: 'true-wireless-earbuds',
    description: 'True wireless earbuds with premium sound quality, touch controls, and 24-hour total battery life with charging case.',
    price: 79.99,
    originalPrice: 99.99,
    images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600'],
    category: 'Electronics',
    stock: 80,
    rating: 4.4,
    numReviews: 412,
    featured: true,
    brand: 'SoundMax'
  },
  {
    _id: '11',
    name: 'Coffee Maker Deluxe',
    slug: 'coffee-maker-deluxe',
    description: 'Programmable coffee maker with thermal carafe. Brews 12 cups with adjustable strength settings.',
    price: 119.99,
    originalPrice: 149.99,
    images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600'],
    category: 'Home & Garden',
    stock: 35,
    rating: 4.5,
    numReviews: 145,
    featured: false,
    brand: 'BrewMaster'
  },
  {
    _id: '12',
    name: 'Fitness Tracker Band',
    slug: 'fitness-tracker-band',
    description: 'Slim fitness tracker with heart rate monitor, step counter, sleep tracking, and 10-day battery life.',
    price: 59.99,
    originalPrice: 79.99,
    images: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600'],
    category: 'Electronics',
    stock: 90,
    rating: 4.3,
    numReviews: 324,
    featured: false,
    brand: 'TechWear'
  },
  {
    _id: '13',
    name: 'Minimalist Watch',
    slug: 'minimalist-watch',
    description: 'Elegant minimalist watch with genuine leather strap. Water-resistant and sapphire crystal glass.',
    price: 159.99,
    originalPrice: 199.99,
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600'],
    category: 'Clothing',
    stock: 40,
    rating: 4.8,
    numReviews: 198,
    featured: true,
    brand: 'TimeStyle'
  },
  {
    _id: '14',
    name: 'Backpack Pro',
    slug: 'backpack-pro',
    description: 'Premium backpack with laptop compartment, USB charging port, and anti-theft design. Perfect for work and travel.',
    price: 69.99,
    originalPrice: 89.99,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600'],
    category: 'Clothing',
    stock: 65,
    rating: 4.6,
    numReviews: 234,
    featured: true,
    brand: 'TravelPro'
  },
  {
    _id: '15',
    name: 'Aromatherapy Diffuser',
    slug: 'aromatherapy-diffuser',
    description: 'Ultrasonic essential oil diffuser with LED mood lighting. Whisper-quiet operation and auto shut-off.',
    price: 34.99,
    originalPrice: 44.99,
    images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600'],
    category: 'Home & Garden',
    stock: 85,
    rating: 4.5,
    numReviews: 167,
    featured: false,
    brand: 'AromaLife'
  },
  {
    _id: '16',
    name: 'Wireless Charging Pad',
    slug: 'wireless-charging-pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.',
    price: 29.99,
    originalPrice: 39.99,
    images: ['https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=600'],
    category: 'Electronics',
    stock: 120,
    rating: 4.4,
    numReviews: 289,
    featured: false,
    brand: 'PowerUp'
  }
];

// Get all products with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      category,
      search,
      sort = 'createdAt',
      order = 'desc',
      page = 1,
      limit = 12,
      featured
    } = req.query;

    let query = {};

    if (category && category !== 'all') {
      query.category = category;
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (search) {
      query.$text = { $search: search };
    }

    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const products = await Product.find(query)
      .sort({ [sort]: sortOrder })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Product.countDocuments(query);

    if (products.length === 0) {
      // Return mock data for demo
      let filteredProducts = [...mockProducts];
      
      if (category && category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
      }
      
      if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
        );
      }
      
      if (featured === 'true') {
        filteredProducts = filteredProducts.filter(p => p.featured);
      }

      return res.json({
        products: filteredProducts,
        total: filteredProducts.length,
        page: 1,
        pages: 1
      });
    }

    res.json({
      products,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product by slug
router.get('/slug/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    
    if (!product) {
      // Return mock product for demo
      const mockProduct = mockProducts.find(p => p.slug === req.params.slug);
      if (mockProduct) {
        return res.json(mockProduct);
      }
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      // Return mock product for demo
      const mockProduct = mockProducts.find(p => p._id === req.params.id);
      if (mockProduct) {
        return res.json(mockProduct);
      }
      return res.status(404).json({ message: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get featured products
router.get('/featured/list', async (req, res) => {
  try {
    const products = await Product.find({ featured: true }).limit(8);
    
    if (products.length === 0) {
      return res.json(mockProducts.filter(p => p.featured));
    }
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get categories
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    
    if (categories.length === 0) {
      return res.json([
        'Electronics',
        'Clothing',
        'Home & Garden',
        'Sports',
        'Books',
        'Toys',
        'Beauty',
        'Food'
      ]);
    }
    
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create product (admin)
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update product (admin)
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete product (admin)
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
