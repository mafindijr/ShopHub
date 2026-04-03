const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Get all orders (for user or admin)
router.get('/', async (req, res) => {
  try {
    const { userId, orderNumber } = req.query;
    
    let query = {};
    
    if (userId) {
      query.user = userId;
    }
    
    if (orderNumber) {
      query.orderNumber = orderNumber;
    }
    
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(50);
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order
router.get('/:orderNumber', async (req, res) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create order (checkout)
router.post('/create', async (req, res) => {
  try {
    const { 
      userId, 
      sessionId, 
      items, 
      shippingAddress, 
      paymentMethod,
      subtotal,
      shippingCost = 9.99,
      tax
    } = req.body;
    
    // Calculate totals if not provided
    const calculatedSubtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const calculatedTax = tax || (calculatedSubtotal * 0.08); // 8% tax
    const total = calculatedSubtotal + shippingCost + calculatedTax;
    
    const order = new Order({
      user: userId || null,
      items: items.map(item => ({
        product: item.product || item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity
      })),
      shippingAddress,
      paymentMethod: paymentMethod || 'credit_card',
      paymentStatus: 'pending',
      orderStatus: 'processing',
      subtotal: calculatedSubtotal,
      shippingCost,
      tax: calculatedTax,
      total
    });
    
    await order.save();
    
    // Clear the cart after successful order
    if (userId) {
      await Cart.findOneAndUpdate(
        { user: userId },
        { items: [], updatedAt: Date.now() }
      );
    } else if (sessionId) {
      await Cart.findOneAndUpdate(
        { sessionId },
        { items: [], updatedAt: Date.now() }
      );
    }
    
    res.status(201).json({
      success: true,
      order,
      message: 'Order created successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status (admin)
router.put('/:orderNumber/status', async (req, res) => {
  try {
    const { orderStatus, paymentStatus } = req.body;
    
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    if (orderStatus) {
      order.orderStatus = orderStatus;
    }
    
    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }
    
    order.updatedAt = Date.now();
    await order.save();
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mock payment for demo
router.post('/:orderNumber/pay', async (req, res) => {
  try {
    const order = await Order.findOne({ orderNumber: req.params.orderNumber });
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // Simulate payment processing
    order.paymentStatus = 'paid';
    order.orderStatus = 'processing';
    order.updatedAt = Date.now();
    await order.save();
    
    res.json({
      success: true,
      order,
      message: 'Payment successful'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
