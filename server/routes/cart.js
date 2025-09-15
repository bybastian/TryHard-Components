const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Obtener carrito del usuario
router.get('/', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;
    const cart = await Cart.findOne({ userId }).populate('items.productId');

    if (!cart) {
      return res.json({ items: [] });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Agregar producto al carrito
router.post('/add', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;
    const { productId, quantity = 1 } = req.body;

    // Verificar que el producto existe
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    // Verificar stock disponible
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Stock insuficiente' });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Crear nuevo carrito
      cart = new Cart({
        userId,
        items: [{ productId, quantity }]
      });
    } else {
      // Verificar si el producto ya está en el carrito
      const existingItem = cart.items.find(item =>
        item.productId.toString() === productId
      );

      if (existingItem) {
        // Actualizar cantidad
        existingItem.quantity += quantity;
      } else {
        // Agregar nuevo item
        cart.items.push({ productId, quantity });
      }
    }

    await cart.save();
    await cart.populate('items.productId');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Actualizar cantidad de producto en carrito
router.put('/update', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;
    const { productId, quantity } = req.body;

    if (quantity <= 0) {
      return res.status(400).json({ message: 'La cantidad debe ser mayor a 0' });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Carrito no encontrado' });
    }

    const item = cart.items.find(item =>
      item.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: 'Producto no encontrado en carrito' });
    }

    // Verificar stock
    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Stock insuficiente' });
    }

    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.productId');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Eliminar producto del carrito
router.delete('/remove/:productId', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Carrito no encontrado' });
    }

    cart.items = cart.items.filter(item =>
      item.productId.toString() !== productId
    );

    await cart.save();
    await cart.populate('items.productId');

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Limpiar carrito
router.delete('/clear', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;

    await Cart.findOneAndUpdate(
      { userId },
      { items: [] }
    );

    res.json({ message: 'Carrito vaciado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
