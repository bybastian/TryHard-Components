import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const RoleDebugger = () => {
  const { user, isAuthenticated } = useAuth0();

  if (!isAuthenticated) {
    return <div>No autenticado</div>;
  }

  const roles = user ? user['https://tryhardcomponents.com/roles'] : [];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Información de Usuario y Roles</h3>

      <div className="space-y-2">
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Nombre:</strong> {user?.name}</p>
        <p><strong>Roles:</strong> {roles ? JSON.stringify(roles) : 'Sin roles'}</p>
        <p><strong>Es Admin:</strong> {roles?.includes('admin') ? 'Sí' : 'No'}</p>
        <p><strong>Es Vendedor:</strong> {roles?.includes('vendedor') ? 'Sí' : 'No'}</p>
      </div>

      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h4 className="font-medium mb-2">Datos completos del usuario:</h4>
        <pre className="text-xs overflow-auto">
          {JSON.stringify(user, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default RoleDebugger;
