import React, { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Navigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const { loginWithRedirect, isAuthenticated, isLoading, error } = useAuth0();
  const [authError, setAuthError] = useState(null);

  // Si ya está autenticado, redirigir al home
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleLogin = async () => {
    try {
      setAuthError(null);
      await loginWithRedirect({
        appState: {
          returnTo: window.location.pathname
        }
      });
    } catch (err) {
      console.error('Login error:', err);
      setAuthError('Error al iniciar sesión. Verifica tu configuración de Auth0.');
    }
  };

  const handleSignUp = async () => {
    try {
      setAuthError(null);
      await loginWithRedirect({
        appState: {
          returnTo: window.location.pathname
        },
        authorizationParams: {
          screen_hint: 'signup'
        }
      });
    } catch (err) {
      console.error('Sign up error:', err);
      setAuthError('Error al registrarse. Verifica tu configuración de Auth0.');
    }
  };

  if (isLoading) {
    return (
      <div className="login-page loading-container">
        <div className="loading-content">
          <div className="spinner"></div>
          <p className="loading-text">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      {/* Imagen de fondo con overlay */}
      <div className="background-image">
        <img
          src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1920&h=1080&fit=crop&crop=center"
          alt="Gaming Setup Background"
        />
        <div className="background-overlay"></div>
      </div>

      <div className="content">
        {/* Lado izquierdo - Información y branding */}
        <div className="left-section">
          {/* Logo principal */}
          <div className="logo-section">
            <div className="logo-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="brand-title">
                Try Hard Components
              </h1>
              <p className="brand-subtitle">Gaming & Workstation</p>
            </div>
          </div>

          {/* Título principal */}
          <div className="hero-section">
            <h2 className="hero-title">
              Construye tu
              <span className="gradient-text"> PC Perfecta</span>
            </h2>
            <p className="hero-description">
              Los mejores componentes para gaming, streaming y workstations profesionales.
              Calidad garantizada y precios competitivos.
            </p>
          </div>

          {/* Galería de productos */}
          <div className="product-gallery">
            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1591488320449-011701bb6704?w=300&h=200&fit=crop"
                alt="GPU"
              />
              <p>RTX 4090</p>
            </div>
            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=300&h=200&fit=crop"
                alt="CPU"
              />
              <p>Ryzen 9</p>
            </div>
            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=200&fit=crop"
                alt="Keyboard"
              />
              <p>Gaming RGB</p>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Productos</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Soporte</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Clientes</div>
            </div>
          </div>
        </div>

        {/* Lado derecho - Formulario de login */}
        <div className="right-section">
          <div className="login-form">
            {/* Header del formulario */}
            <div className="form-header">
              <div className="form-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="form-title">
                ¡Bienvenido!
              </h3>
              <p className="form-description">
                Accede a tu cuenta para continuar
              </p>
            </div>

            {/* Mostrar errores si existen */}
            {(authError || error) && (
              <div className="error-message">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{authError || error.message}</span>
              </div>
            )}

            {/* Botones de acción */}
            <div className="form-actions">
              <button
                onClick={handleLogin}
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="spinner-small"></div>
                    Conectando...
                  </>
                ) : (
                  <>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Iniciar Sesión
                  </>
                )}
              </button>

              <div className="divider">
                <div className="divider-line"></div>
                <div className="divider-text">¿Primera vez aquí?</div>
              </div>

              <button
                onClick={handleSignUp}
                className="signup-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="spinner-small"></div>
                    Creando cuenta...
                  </>
                ) : (
                  <>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Crear Cuenta Gratis
                  </>
                )}
              </button>
            </div>

            {/* Beneficios compactos */}
            <div className="benefits-section">
              <div className="benefits-list">
                {[
                  { icon: "M5 13l4 4L19 7", text: "Carrito guardado" },
                  { icon: "M13 10V3L4 14h7v7l9-11h-7z", text: "Envío express" },
                  { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1", text: "Ofertas exclusivas" }
                ].map((benefit, index) => (
                  <div key={index} className="benefit-item">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={benefit.icon} />
                    </svg>
                    {benefit.text}
                  </div>
                ))}
              </div>
            </div>

            {/* Footer del formulario */}
            <div className="footer-section">
              <p className="footer-text">
                Al continuar, aceptas nuestros{' '}
                <a href="#" className="footer-link">términos</a> y{' '}
                <a href="#" className="footer-link">privacidad</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Elementos decorativos */}
      <div className="decorative-circle-1"></div>
      <div className="decorative-circle-2"></div>
      <div className="decorative-circle-3"></div>
    </div>
  );
};

export default LoginPage;
