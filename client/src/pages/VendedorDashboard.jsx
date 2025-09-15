import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const VendedorDashboard = () => {
  const { getAccessTokenSilently } = useAuth0();
  const [stats, setStats] = useState(null);
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stats');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = await getAccessTokenSilently();

        // Obtener estadísticas
        const statsResponse = await fetch(`${API_URL}/api/sales/stats/summary`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStats(statsData);
        }

        // Obtener ventas recientes
        const salesResponse = await fetch(`${API_URL}/api/sales/all?limit=20`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (salesResponse.ok) {
          const salesData = await salesResponse.json();
          setSales(salesData.sales);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = await getAccessTokenSilently();
      const response = await fetch(`${API_URL}/api/sales/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        // Actualizar estado local
        setSales(prevSales =>
          prevSales.map(sale =>
            sale._id === orderId ? { ...sale, status: newStatus } : sale
          )
        );
        alert('Estado actualizado correctamente');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error al actualizar el estado');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-500 mx-auto"></div>
          <p className="mt-4 text-xl">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Vendedor</h1>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('stats')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'stats'
                    ? 'border-cyan-500 text-cyan-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Estadísticas
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'orders'
                    ? 'border-cyan-500 text-cyan-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Gestión de Pedidos
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'stats' && (
              <div>
                {/* Estadísticas generales */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Total Ventas</h3>
                    <p className="text-3xl font-bold">{stats?.totalSales || 0}</p>
                  </div>
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Ingresos Totales</h3>
                    <p className="text-3xl font-bold">${(stats?.totalRevenue || 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Pendientes</h3>
                    <p className="text-3xl font-bold">
                      {stats?.salesByStatus?.find(s => s._id === 'pending')?._count || 0}
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Entregados</h3>
                    <p className="text-3xl font-bold">
                      {stats?.salesByStatus?.find(s => s._id === 'delivered')?._count || 0}
                    </p>
                  </div>
                </div>

                {/* Productos más vendidos */}
                <div className="bg-white rounded-lg border p-6">
                  <h3 className="text-xl font-semibold mb-4">Productos Más Vendidos</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2">Producto</th>
                          <th className="text-left py-2">Cantidad Vendida</th>
                          <th className="text-left py-2">Ingresos</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats?.topProducts?.map((product, index) => (
                          <tr key={index} className="border-b">
                            <td className="py-2">{product._id}</td>
                            <td className="py-2">{product.totalSold}</td>
                            <td className="py-2">${product.revenue.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Pedidos Recientes</h3>
                <div className="space-y-4">
                  {sales.map((sale) => (
                    <div key={sale._id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold">Pedido #{sale._id.slice(-8)}</h4>
                          <p className="text-gray-600">Cliente: {sale.customerName}</p>
                          <p className="text-gray-600">Email: {sale.customerEmail}</p>
                          <p className="text-gray-600">
                            Fecha: {new Date(sale.createdAt).toLocaleDateString('es-CO')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">${sale.total.toLocaleString()}</p>
                          <select
                            value={sale.status}
                            onChange={(e) => updateOrderStatus(sale._id, e.target.value)}
                            className={`mt-2 px-3 py-1 rounded-full text-sm ${getStatusColor(sale.status)}`}
                          >
                            <option value="pending">Pendiente</option>
                            <option value="confirmed">Confirmado</option>
                            <option value="shipped">Enviado</option>
                            <option value="delivered">Entregado</option>
                            <option value="cancelled">Cancelado</option>
                          </select>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <h5 className="font-medium mb-2">Productos:</h5>
                        <div className="space-y-1">
                          {sale.products.map((item, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span>{item.name} x{item.quantity}</span>
                              <span>${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendedorDashboard;