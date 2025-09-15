import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ProductManagementPage from './pages/ProductManagementPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import VendedorDashboard from './pages/VendedorDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/categoria/:category" element={<CategoryPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas Protegidas */}
        <Route path="/checkout" element={<ProtectedRoute component={CheckoutPage} />} />
        <Route path="/products" element={<ProtectedRoute component={ProductManagementPage} />} />
        <Route path="/profile" element={<ProtectedRoute component={ProfilePage} />} />
        <Route path="/vendedor" element={<ProtectedRoute component={VendedorDashboard} />} />
        <Route path="/admin" element={<ProtectedRoute component={AdminDashboard} />} />
      </Route>
    </Routes>
  );
}

export default App;