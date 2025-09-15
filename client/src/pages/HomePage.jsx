import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import './HomePage.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  const categories = [
    { name: 'Todos', value: '' },
    { name: 'Procesadores', value: 'procesadores' },
    { name: 'Gráficas', value: 'graficas' },
    { name: 'Motherboards', value: 'motherboards' },
    { name: 'RAM', value: 'ram' },
    { name: 'Almacenamiento', value: 'almacenamiento' },
    { name: 'Fuentes', value: 'fuentes' },
    { name: 'Periféricos', value: 'perifericos' },
    { name: 'Refrigeración', value: 'refrigeracion' }
  ];

  // Cargar productos
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/api/products`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
          setFilteredProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filtrar productos
  useEffect(() => {
    let filtered = products;

    // Filtrar por categoría
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-container">
          <h1 className="hero-title">
            Bienvenido a Try Hard Components
          </h1>
          <p className="hero-description">
            Tu tienda de confianza para los mejores componentes de PC gaming y workstation
          </p>
          <div className="hero-search">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Filtros y productos */}
      <div className="main-content">
        {/* Filtros por categoría */}
        <div className="filters-section">
          <h2 className="filters-title">Categorías</h2>
          <div className="category-buttons">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`category-button ${selectedCategory === category.value ? 'active' : ''}`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Resultados */}
        <div className="results-section">
          <h2 className="results-title">
            {selectedCategory
              ? `${categories.find(c => c.value === selectedCategory)?.name} (${filteredProducts.length})`
              : `Todos los productos (${filteredProducts.length})`
            }
          </h2>
        </div>

        {/* Grid de productos */}
        {filteredProducts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V4a1 1 0 00-1-1H6a1 1 0 00-1 1v1M7 7h10"></path>
              </svg>
            </div>
            <h3 className="empty-title">
              No se encontraron productos
            </h3>
            <p className="empty-description">
              {searchTerm || selectedCategory
                ? 'Intenta cambiar los filtros o términos de búsqueda'
                : 'Estamos recuperando stock. ¡Vuelve pronto!'
              }
            </p>
            {(searchTerm || selectedCategory) && (
              <p className="empty-description" style={{ fontSize: '0.9rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
                También puedes explorar todas las categorías disponibles
              </p>
            )}
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Sección de características */}
      <div className="features-section">
        <div className="features-container">
          <h2 className="features-title">
            ¿Por qué elegir Try Hard Components?
          </h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <p>Garantia</p>
              </div>
              <h3 className="feature-title">Productos Originales</h3>
              <p className="feature-description">Todos nuestros productos son 100% originales con garantía oficial</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <p>Envío</p>
              </div>
              <h3 className="feature-title">Envío Rápido</h3>
              <p className="feature-description">Entregas en 24-48 horas en Bogotá y 3-5 días a nivel nacional</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <p>Soporte</p>
              </div>
              <h3 className="feature-title">Soporte Técnico</h3>
              <p className="feature-description">Nuestro equipo te ayuda a elegir los mejores componentes para tu build</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;