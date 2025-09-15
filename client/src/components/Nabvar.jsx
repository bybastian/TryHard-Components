import { NavLink } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { useCart } from '../contexts/CartContext.jsx';
import LoginButton from './LoginButton.jsx';
import LogoutButton from './LogoutButton.jsx';
import CartDropdown from './CartDropdown.jsx';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user } = useAuth0();
  const { getCartCount } = useCart();
  const roles = user ? user['https://tryhardcomponents.com/roles'] : [];

  const categories = [
    { name: 'Procesadores', value: 'procesadores' },
    { name: 'Gráficas', value: 'graficas' },
    { name: 'Motherboards', value: 'motherboards' },
    { name: 'RAM', value: 'ram' },
    { name: 'Almacenamiento', value: 'almacenamiento' },
    { name: 'Fuentes', value: 'fuentes' },
    { name: 'Periféricos', value: 'perifericos' },
    { name: 'Refrigeración', value: 'refrigeracion' }
  ];

  return (
    <header className="navbar">
      {/* Barra principal */}
      <nav className="navbar-main">
        <NavLink to="/" className="navbar-brand">
          Try Hard Components
        </NavLink>

        {/* Buscador */}
        <div className="navbar-search">
          <input
            type="text"
            placeholder="Buscar productos..."
          />
        </div>

        <div className="navbar-actions">
          {isAuthenticated && (
            <div className="navbar-cart">
              <CartDropdown />
              {getCartCount() > 0 && (
                <span className="navbar-cart-count">
                  {getCartCount()}
                </span>
              )}
            </div>
          )}
          <NavLink to="/" className="navbar-link">Inicio</NavLink>
          {isAuthenticated && <NavLink to="/profile" className="navbar-link">Perfil</NavLink>}
          {isAuthenticated && <NavLink to="/products" className="navbar-link">Productos</NavLink>}
          {isAuthenticated && roles.includes('vendedor') && <NavLink to="/vendedor" className="navbar-link">Vendedor</NavLink>}
          {isAuthenticated && roles.includes('admin') && <NavLink to="/admin" className="navbar-link">Admin</NavLink>}
          {isAuthenticated ? <LogoutButton /> : <LoginButton />}
        </div>
      </nav>

      {/* Barra de categorías */}
      <div className="navbar-categories">
        <div className="navbar-categories-container">
          <nav className="navbar-categories-nav">
            {categories.map((category) => (
              <NavLink
                key={category.value}
                to={`/categoria/${category.value}`}
                className="navbar-category-link"
              >
                {category.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;