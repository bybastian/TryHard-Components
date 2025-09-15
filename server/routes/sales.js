const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Crear nueva venta (checkout)
router.post('/checkout', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;
    const { customerName, customerEmail, paymentMethod } = req.body;

    // Obtener carrito del usuario
    const cart = await Cart.findOne({ userId }).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'El carrito está vacío' });
    }

    // Verificar stock y calcular totales
    let subtotal = 0;
    const saleProducts = [];

    for (const item of cart.items) {
      const product = item.productId;

      // Verificar stock disponible
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Stock insuficiente para ${product.name}. Disponible: ${product.stock}`
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      saleProducts.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity
      });
    }

    // Calcular IVA (19% en Colombia)
    const iva = subtotal * 0.19;
    const total = subtotal + iva;

    // Crear la venta
    const sale = new Sale({
      customerName,
      customerEmail,
      userId,
      products: saleProducts,
      subtotal,
      iva,
      total,
      paymentMethod
    });

    await sale.save();

    // Actualizar stock de productos
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.productId._id,
        { $inc: { stock: -item.quantity } }
      );
    }

    // Limpiar carrito
    await Cart.findOneAndUpdate(
      { userId },
      { items: [] }
    );

    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener ventas del usuario
router.get('/my-orders', async (req, res) => {
  try {
    const userId = req.auth.payload.sub;
    const sales = await Sale.find({ userId }).sort({ createdAt: -1 });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener todas las ventas (solo para vendedores/admin)
router.get('/all', async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = status ? { status } : {};

    const sales = await Sale.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Sale.countDocuments(filter);

    res.json({
      sales,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener venta por ID
router.get('/:id', async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);
    if (!sale) {
      return res.status(404).json({ message: 'Venta no encontrada' });
    }

    // Verificar que el usuario puede ver esta venta
    const userId = req.auth.payload.sub;
    if (sale.userId !== userId) {
      return res.status(403).json({ message: 'No autorizado' });
    }

    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Actualizar estado de venta (solo para vendedores/admin)
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const sale = await Sale.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!sale) {
      return res.status(404).json({ message: 'Venta no encontrada' });
    }

    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener estadísticas de ventas
router.get('/stats/summary', async (req, res) => {
  try {
    const totalSales = await Sale.countDocuments();
    const totalRevenue = await Sale.aggregate([
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    const salesByStatus = await Sale.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const topProducts = await Sale.aggregate([
      { $unwind: '$products' },
      {
        $group: {
          _id: '$products.name',
          totalSold: { $sum: '$products.quantity' },
          revenue: { $sum: { $multiply: ['$products.price', '$products.quantity'] } }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      totalSales,
      totalRevenue: totalRevenue[0]?.total || 0,
      salesByStatus,
      topProducts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
