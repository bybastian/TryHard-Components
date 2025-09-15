import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const CartContext = createContext();

// Reducer para manejar el estado del carrito
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return {
        ...state,
        items: action.payload,
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.productId._id === action.payload.productId._id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.productId._id === action.payload.productId._id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, action.payload]
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.productId._id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.productId._id !== action.payload)
      };
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const [cart, dispatch] = useReducer(cartReducer, {
    items: [],
    loading: false
  });

  const API_URL = import.meta.env.VITE_API_SERVER_URL || 'http://localhost:3001';

  // Función para hacer peticiones autenticadas
  const authenticatedFetch = async (url, options = {}) => {
    if (!isAuthenticated) {
      throw new Error('Usuario no autenticado');
    }

    const token = await getAccessTokenSilently();
    return fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...options.headers
      }
    });
  };

  // Cargar carrito del usuario
  const loadCart = async () => {
    if (!isAuthenticated) return;

    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await authenticatedFetch(`${API_URL}/api/cart`);

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_CART', payload: data.items || [] });
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Agregar producto al carrito
  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await authenticatedFetch(`${API_URL}/api/cart/add`, {
        method: 'POST',
        body: JSON.stringify({ productId, quantity })
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_CART', payload: data.items });
        return true;
      } else {
        const error = await response.json();
        throw new Error(error.message);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  };

  // Actualizar cantidad en carrito
  const updateQuantity = async (productId, quantity) => {
    try {
      const response = await authenticatedFetch(`${API_URL}/api/cart/update`, {
        method: 'PUT',
        body: JSON.stringify({ productId, quantity })
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_CART', payload: data.items });
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  // Remover producto del carrito
  const removeFromCart = async (productId) => {
    try {
      const response = await authenticatedFetch(`${API_URL}/api/cart/remove/${productId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const data = await response.json();
        dispatch({ type: 'SET_CART', payload: data.items });
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  // Limpiar carrito
  const clearCart = async () => {
    try {
      const response = await authenticatedFetch(`${API_URL}/api/cart/clear`, {
        method: 'DELETE'
      });

      if (response.ok) {
        dispatch({ type: 'CLEAR_CART' });
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  // Calcular totales
  const getCartTotals = () => {
    const subtotal = cart.items.reduce((total, item) => {
      return total + (item.productId.price * item.quantity);
    }, 0);

    const iva = subtotal * 0.19; // 19% IVA
    const total = subtotal + iva;

    return { subtotal, iva, total };
  };

  // Obtener cantidad total de items
  const getCartCount = () => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  };

  // Cargar carrito cuando el usuario se autentica
  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      dispatch({ type: 'CLEAR_CART' });
    }
  }, [isAuthenticated]);

  const value = {
    cart: cart.items,
    loading: cart.loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotals,
    getCartCount,
    loadCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
