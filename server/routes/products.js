const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Obtener todos los productos
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener producto por ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener productos por categoría
router.get('/category/:category', async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category,
      isActive: true
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Crear producto (solo para vendedores/admin)
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Crear múltiples productos (bulk insert)
router.post('/bulk', async (req, res) => {
  try {
    const products = req.body;

    // Validar que sea un array
    if (!Array.isArray(products)) {
      return res.status(400).json({
        message: 'El body debe ser un array de productos'
      });
    }

    // Validar que no esté vacío
    if (products.length === 0) {
      return res.status(400).json({
        message: 'El array de productos no puede estar vacío'
      });
    }

    // Procesar productos para sanitizar las claves de specifications (Mongoose Maps no permiten puntos)
    const processedProducts = products.map(product => {
      if (product.specifications && typeof product.specifications === 'object') {
        // Sanitizar las claves reemplazando puntos por guiones bajos
        const sanitizedSpecs = {};
        Object.entries(product.specifications).forEach(([key, value]) => {
          const sanitizedKey = key.replace(/\./g, '_');
          sanitizedSpecs[sanitizedKey] = String(value);
        });
        product.specifications = sanitizedSpecs;
      }
      return product;
    });

    // Insertar productos en bulk
    const savedProducts = await Product.insertMany(processedProducts);

    res.status(201).json({
      message: `${savedProducts.length} productos creados exitosamente`,
      products: savedProducts,
      count: savedProducts.length
    });
  } catch (error) {
    console.error('Error en bulk insert:', error);
    res.status(400).json({
      message: 'Error al crear productos en bulk',
      error: error.message
    });
  }
});

// Actualizar producto
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Eliminar producto (marcar como inactivo)
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
