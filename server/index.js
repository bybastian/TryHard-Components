const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
require('dotenv').config();

const { auth } = require('express-oauth2-jwt-bearer');

const app = express();
const port = process.env.PORT || 3001;

// --- Middlewares ---
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// --- Auth0 Middleware ---
// Valida el token en las peticiones que lo requieran
const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
});


// --- Conexión a MongoDB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));


// --- Rutas ---
// Importar rutas
const productsRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const salesRoutes = require('./routes/sales');

// Rutas públicas
app.get('/api/public', (req, res) => {
  res.json({
    message: 'Hello from a public endpoint! You don\'t need to be authenticated to see this.'
  });
});

// Rutas de productos (públicas para ver, privadas para modificar)
app.use('/api/products', productsRoutes);

// Rutas de carrito (requieren autenticación)
app.use('/api/cart', checkJwt, cartRoutes);

// Rutas de ventas (requieren autenticación)
app.use('/api/sales', checkJwt, salesRoutes);

// Ruta privada (requiere token válido)
app.get('/api/private', checkJwt, (req, res) => {
  console.log(req.auth); // Información del token decodificado
  res.json({
    message: `Hello from a private endpoint! Your user ID is ${req.auth.payload.sub}.`
  });
});

// Ruta para Vendedores (requiere token y rol específico)
// Vamos a crear este middleware en el siguiente archivo.
const { checkRole } = require('./middleware/auth');

app.get('/api/vendedor', checkJwt, checkRole('vendedor'), (req, res) => {
    res.json({ message: 'Bienvenido, Vendedor. Tienes acceso a la gestión de productos.' });
});

// Ruta para Admins (requiere token y rol específico)
app.get('/api/admin', checkJwt, checkRole('admin'), (req, res) => {
    res.json({ message: 'Bienvenido, Admin. Tienes acceso total.' });
});


// --- Iniciar Servidor ---
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});