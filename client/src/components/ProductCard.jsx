import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useCart } from '../contexts/CartContext.jsx';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { isAuthenticated } = useAuth0();
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Debes iniciar sesión para agregar productos al carrito');
      return;
    }

    try {
      await addToCart(product._id);
      // Aquí podrías agregar una notificación de éxito
      alert('Producto agregado al carrito');
    } catch (error) {
      alert(error.message || 'Error al agregar producto al carrito');
    }
  };

  return (
    <div className="product-card">
      {/* Imagen del producto */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
        {product.stock <= 5 && product.stock > 0 && (
          <div className="product-stock-badge">
            ¡Últimas {product.stock}!
          </div>
        )}
        {product.stock === 0 && (
          <div className="product-out-of-stock">
            <span className="product-out-of-stock-text">Agotado</span>
          </div>
        )}
      </div>

      {/* Contenido del producto */}
      <div className="product-content">
        <div className="product-category">
          <span className="product-category-badge">
            {product.category}
          </span>
        </div>

        <h3 className="product-title">
          {product.name}
        </h3>

        <p className="product-brand">
          {product.brand}
        </p>

        <p className="product-description">
          {product.description}
        </p>

        {/* Especificaciones destacadas */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="product-specs">
            <div className="product-specs-list">
              {Object.entries(product.specifications).slice(0, 2).map(([key, value]) => (
                <div key={key} className="product-spec-item">
                  <span>{key}:</span>
                  <span className="product-spec-label">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Precio y botón */}
        <div className="product-footer">
          <div className="product-price-section">
            <span className="product-price">
              ${product.price.toLocaleString()}
            </span>
            <div className="product-stock-info">
              Stock: {product.stock}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || !isAuthenticated}
            className="product-add-button"
          >
            {product.stock === 0 ? 'Agotado' :
             !isAuthenticated ? 'Inicia Sesión' :
             'Agregar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
