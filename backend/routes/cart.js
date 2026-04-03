const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get cart by session or user
router.get('/', async (req, res) => {
  try {
    const { sessionId, userId } = req.query;

    let cart;

    if (userId) {
      cart = await Cart.findOne({ user: userId }).populate('items.product');
    } else if (sessionId) {
      cart = await Cart.findOne({ sessionId }).populate('items.product');
    }

    if (!cart) {
      return res.json({ items: [], total: 0 });
    }

    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({
      items: cart.items,
      total: total.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add item to cart
router.post('/add', async (req, res) => {
  try {
    const { productId, quantity = 1, sessionId, userId } = req.body;

    // Find the product
    let product;

    try {
      product = await Product.findById(productId);
    } catch (e) {
      // Product not found in DB, use mock data
      const mockProducts = [
        { _id: '1', name: 'Wireless Bluetooth Headphones', price: 149.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
        { _id: '2', name: 'Smart Watch Pro', price: 299.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
        { _id: '3', name: 'Premium Leather Jacket', price: 189.99, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500' },
        { _id: '4', name: 'Running Shoes Elite', price: 129.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' },
        { _id: '5', name: 'Organic Green Tea Set', price: 45.99, image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500' },
        { _id: '6', name: 'Designer Sunglasses', price: 89.99, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500' },
        { _id: '7', name: 'Home Security Camera', price: 79.99, image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=500' },
        { _id: '8', name: 'Yoga Mat Premium', price: 39.99, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500' },
        { _id: '9', name: 'Skincare Collection', price: 79.99, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500' },
        { _id: '10', name: 'Wireless Earbuds', price: 79.99, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500' },
        { _id: '11', name: 'Coffee Maker Deluxe', price: 119.99, image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500' },
        { _id: '12', name: 'Fitness Tracker Band', price: 59.99, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500' }
      ];
      product = mockProducts.find(p => p._id === productId);
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Find or create cart
    let cart;

    if (userId) {
      cart = await Cart.findOne({ user: userId });
      if (!cart) {
        cart = new Cart({ user: userId, items: [] });
      }
    } else {
      cart = await Cart.findOne({ sessionId });
      if (!cart) {
        cart = new Cart({ sessionId, items: [] });
      }
    }

    // Check if item already in cart
    const existingItem = cart.items.find(item =>
      item.product && item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        product: productId,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity
      });
    }

    cart.updatedAt = Date.now();
    await cart.save();

    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({
      items: cart.items,
      total: total.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update cart item quantity
router.put('/update', async (req, res) => {
  try {
    const { productId, quantity, sessionId, userId } = req.body;

    let cart;
    if (userId) {
      cart = await Cart.findOne({ user: userId });
    } else {
      cart = await Cart.findOne({ sessionId });
    }

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.find(item =>
      item.product && item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(item =>
        item.product && item.product.toString() !== productId
      );
    } else {
      item.quantity = quantity;
    }

    cart.updatedAt = Date.now();
    await cart.save();

    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({
      items: cart.items,
      total: total.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove item from cart
router.delete('/remove/:productId', async (req, res) => {
  try {
    const { sessionId, userId } = req.query;
    const productId = req.params.productId;

    let cart;
    if (userId) {
      cart = await Cart.findOne({ user: userId });
    } else {
      cart = await Cart.findOne({ sessionId });
    }

    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(item =>
      item.product && item.product.toString() !== productId
    );

    cart.updatedAt = Date.now();
    await cart.save();

    const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    res.json({
      items: cart.items,
      total: total.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Clear cart
router.delete('/clear', async (req, res) => {
  try {
    const { sessionId, userId } = req.query;

    let cart;
    if (userId) {
      cart = await Cart.findOne({ user: userId });
    } else {
      cart = await Cart.findOne({ sessionId });
    }

    if (cart) {
      cart.items = [];
      cart.updatedAt = Date.now();
      await cart.save();
    }

    res.json({ items: [], total: 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
