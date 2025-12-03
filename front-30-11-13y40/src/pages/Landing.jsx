import React from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    navigate(`/login?role=${role}`);
  };

  return (
    <div className="min-h-screen bg-pardos-light flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl font-bold text-pardos-primary mb-2">Pardos Chicken</h1>
        <p className="text-xl text-gray-600 mb-12">Sistema de Gestión de Pedidos</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cocinero Card */}
          <div 
            onClick={() => handleRoleSelect('cocina')}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2 border-t-4 border-pardos-primary"
          >
            <div className="text-6xl mb-4">👨‍🍳</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Soy Cocinero</h2>
            <p className="text-gray-500">Gestionar preparación de pedidos</p>
          </div>

          {/* Empacador Card */}
          <div 
            onClick={() => handleRoleSelect('empaque')}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2 border-t-4 border-pardos-secondary"
          >
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Soy Empacador</h2>
            <p className="text-gray-500">Gestionar empaquetado de pedidos</p>
          </div>

          {/* Delivery Card */}
          <div 
            onClick={() => handleRoleSelect('delivery')}
            className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2 border-t-4 border-blue-500"
          >
            <div className="text-6xl mb-4">🛵</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Soy Delivery</h2>
            <p className="text-gray-500">Gestionar entrega de pedidos</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
