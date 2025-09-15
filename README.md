# Try Hard Components - E-commerce de Componentes de PC

## Descripción
Sistema completo de e-commerce especializado en componentes de PC gaming y workstation, desarrollado con React, Node.js, Express, MongoDB y Auth0.

## Características Principales

### Frontend (React)
- **Página Principal**: Catálogo completo de productos con filtros por categoría y búsqueda
- **Navegación por Categorías**: Procesadores, Gráficas, Motherboards, RAM, Almacenamiento, Fuentes, Periféricos, Refrigeración
- **Sistema de Carrito**: Agregar, modificar cantidades, eliminar productos
- **Checkout**: Proceso completo de compra con formulario de envío
- **Autenticación**: Login/logout con Auth0
- **Perfil de Usuario**: Historial de compras
- **Dashboard Vendedor**: Estadísticas de ventas y gestión de pedidos
- **Dashboard Admin**: Gestión completa de inventario y productos

### Backend (Node.js + Express)
- **API RESTful** para productos, carrito y ventas
- **Base de Datos MongoDB** con modelos para:
  - Productos (con inventario y especificaciones)
  - Carrito de compras
  - Ventas (con nombre de usuario, productos, precios, IVA y total)
- **Autenticación JWT** con Auth0
- **Gestión de Stock** automática
- **Cálculo de IVA** (19%)

## Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- MongoDB
- Cuenta de Auth0

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd try-hard-components
```

### 2. Configurar el Backend
```bash
cd server
npm install
```

Crear archivo `.env` en la carpeta `server`:
```env
PORT=3001
MONGO_URI=mongodb://localhost:27017/tryhardcomponents
AUTH0_AUDIENCE=your-auth0-audience
AUTH0_ISSUER_BASE_URL=https://your-domain.auth0.com
```

### 3. Configurar el Frontend
```bash
cd ../client
npm install
```

Crear archivo `.env` en la carpeta `client`:
```env
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
VITE_AUTH0_AUDIENCE=your-auth0-audience
VITE_API_URL=http://localhost:3001
```

### 4. Poblar la Base de Datos
```bash
cd ../server
npm run seed
```

### 5. Ejecutar la Aplicación

Terminal 1 (Backend):
```bash
cd server
npm start
```

Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

La aplicación estará disponible en:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Estructura del Proyecto

```
try-hard-components/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── contexts/       # Context API (CartContext)
│   │   ├── pages/          # Páginas principales
│   │   └── layouts/        # Layouts de la aplicación
├── server/                 # Backend Node.js
│   ├── models/            # Modelos de MongoDB
│   ├── routes/            # Rutas de la API
│   ├── middleware/        # Middlewares de autenticación
│   └── seedDatabase.js    # Script para poblar la BD
```

## API Endpoints

### Productos
- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:id` - Obtener producto por ID
- `GET /api/products/category/:category` - Obtener productos por categoría
- `POST /api/products` - Crear producto (requiere autenticación)
- `PUT /api/products/:id` - Actualizar producto (requiere autenticación)
- `DELETE /api/products/:id` - Eliminar producto (requiere autenticación)

### Carrito
- `GET /api/cart` - Obtener carrito del usuario
- `POST /api/cart/add` - Agregar producto al carrito
- `PUT /api/cart/update` - Actualizar cantidad en carrito
- `DELETE /api/cart/remove/:productId` - Eliminar producto del carrito
- `DELETE /api/cart/clear` - Limpiar carrito

### Ventas
- `POST /api/sales/checkout` - Realizar compra
- `GET /api/sales/my-orders` - Obtener pedidos del usuario
- `GET /api/sales/all` - Obtener todas las ventas (vendedores/admin)
- `GET /api/sales/:id` - Obtener venta por ID
- `PUT /api/sales/:id/status` - Actualizar estado de venta
- `GET /api/sales/stats/summary` - Obtener estadísticas de ventas

## Roles de Usuario

### Cliente
- Navegar productos
- Agregar al carrito
- Realizar compras
- Ver historial de pedidos

### Vendedor
- Todo lo del cliente
- Ver estadísticas de ventas
- Gestionar estados de pedidos

### Administrador
- Todo lo anterior
- Gestión completa de inventario
- Crear, editar y eliminar productos

## Tecnologías Utilizadas

### Frontend
- React 19
- React Router DOM
- Auth0 React SDK
- Tailwind CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- Auth0 JWT Bearer
- CORS
- Morgan (logging)

## Características de Seguridad
- Autenticación JWT con Auth0
- Rutas protegidas
- Validación de roles
- Sanitización de datos
- CORS configurado

## Base de Datos
La base de datos incluye productos predefinidos de componentes de PC:
- Procesadores AMD e Intel
- Tarjetas gráficas NVIDIA y AMD
- Motherboards de diferentes marcas
- Memoria RAM DDR5
- Almacenamiento SSD NVMe
- Fuentes de poder modulares
- Periféricos gaming

Cada producto incluye:
- Información básica (nombre, precio, descripción)
- Especificaciones técnicas
- Control de inventario
- Imágenes
- Estado activo/inactivo

## Contribuir
1. Fork el proyecto
2. Crear una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abrir un Pull Request

## Licencia
MIT License
