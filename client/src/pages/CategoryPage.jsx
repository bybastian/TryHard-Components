import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import './CategoryPage.css';

const CategoryPage = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const categoryNames = {
    'procesadores': 'Procesadores',
    'graficas': 'Tarjetas Gráficas',
    'motherboards': 'Motherboards',
    'ram': 'Memoria RAM',
    'almacenamiento': 'Almacenamiento',
    'fuentes': 'Fuentes de Poder',
    'perifericos': 'Periféricos',
    'refrigeracion': 'Refrigeración'
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/products?category=${category}`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    if (category) {
      fetchProducts();
    }
  }, [category]);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="category-loading">
        <div className="category-loading-spinner"></div>
        <p className="category-loading-text">Cargando productos...</p>
      </div>
    );
  }

  return (
    <div className="category-page">
      {/* Header de categoría */}
      <div className="category-header">
        <div className="category-header-container">
          <h1 className="category-title">
            {categoryNames[category] || category}
          </h1>
          <p className="category-description">
            Encuentra los mejores {categoryNames[category]?.toLowerCase() || category} para tu PC
          </p>
          <div className="category-search">
            <input
              type="text"
              placeholder={`Buscar en ${categoryNames[category]?.toLowerCase() || category}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="category-content">
        <div className="category-results-count">
          {filteredProducts.length} productos encontrados
        </div>

        {filteredProducts.length === 0 ? (
          <div className="category-empty-state">
            <div className="category-empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1H6a1 1 0 00-1 1v1M7 7h10"></path>
              </svg>
            </div>
            <h3 className="category-empty-title">
              No se encontraron productos
            </h3>
            <p className="category-empty-description">
              {searchTerm
                ? 'Intenta con otros términos de búsqueda'
                : 'Estamos recuperando stock. ¡Vuelve pronto!'
              }
            </p>
            <p className="category-empty-message">
              Mientras tanto, explora otras categorías disponibles
            </p>
            <Link to="/" className="category-back-button">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al Inicio
            </Link>
          </div>
        ) : (
          <div className="category-products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
