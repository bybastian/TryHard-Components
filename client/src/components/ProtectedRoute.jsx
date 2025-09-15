import { withAuthenticationRequired } from '@auth0/auth0-react';
import React from 'react';

// Este componente usa un HOC (Higher-Order Component) de Auth0 para proteger la ruta.
// Redirigirá a los usuarios no autenticados a la página de login.
export const ProtectedRoute = ({ component, ...args }) => {
  const Component = withAuthenticationRequired(component, {
    onRedirecting: () => (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Verificando autenticación...</p>
      </div>
    ),
    ...args
  });
  return <Component />;
};