import React, { useState, useEffect } from 'react';
import api from '../services/api';
import OrderCard from '../components/OrderCard';

const KitchenDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    try {
      const response = await api.get('/dashboard/pedidos');
      if (response.data && response.data.pedidos) {
        // Filter out orders with null IDs to prevent React key errors
        const validOrders = response.data.pedidos.filter(o => o.orderId);
        setOrders(validOrders);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Error al cargar pedidos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, []);

  const handleStartCooking = async (order) => {
    try {
      await api.post('/etapas/iniciar', {
        orderId: order.orderId,
        tenantId: 'pardos',
        stage: 'COOKING',
        assignedTo: 'cocinero_frontend' // Ideally from auth context
      });
      fetchOrders(); // Refresh immediately
    } catch (err) {
      console.error('Error starting cooking:', err);
      alert('Error al iniciar cocina');
    }
  };

  const handleFinishCooking = async (order) => {
    try {
      await api.post(`/orders/${order.orderId}/confirm-stage`, {
        stage: 'COOKING',
        userId: 'cocinero_frontend',
        tenantId: 'pardos'
      });
      fetchOrders(); // Refresh immediately
    } catch (err) {
      console.error('Error finishing cooking:', err);
      alert('Error al finalizar cocina');
    }
  };

  // Filter Logic
  const pendingOrders = orders.filter(o => o.status === 'CREATED' || o.status === 'PAID');
  
  const cookingOrders = orders.filter(o => {
    // Check if status is COOKING OR if it has a COOKING step in progress
    if (o.status === 'COOKING') return true;
    const cookingStep = o.etapas?.find(e => e.stepName === 'COOKING');
    return cookingStep && cookingStep.status === 'IN_PROGRESS';
  });

  const cookedOrders = orders.filter(o => {
    // Check if status is PACKAGING (meaning cooking is done) OR if COOKING step is COMPLETED
    if (o.status === 'PACKAGING' || o.status === 'COOKED') return true;
    const cookingStep = o.etapas?.find(e => e.stepName === 'COOKING');
    return cookingStep && cookingStep.status === 'DONE' && o.status !== 'DELIVERY' && o.status !== 'DELIVERED';
  });

  if (loading && orders.length === 0) return <div className="p-8 text-center">Cargando pedidos...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">👨‍🍳 Cocina Dashboard</h1>
        <button onClick={fetchOrders} className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">
          Actualizar
        </button>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-4 mb-4 rounded">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-150px)]">
        
        {/* Column 1: Pendientes */}
        <div className="bg-gray-50 rounded-xl p-4 shadow-inner flex flex-col">
          <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
            <span className="bg-blue-500 w-3 h-3 rounded-full mr-2"></span>
            Pendientes ({pendingOrders.length})
          </h2>
          <div className="flex-1 overflow-y-auto pr-2">
            {pendingOrders.map(order => (
              <OrderCard 
                key={order.orderId} 
                order={order} 
                onAction={handleStartCooking}
                actionLabel="Empezar a Cocinar"
              />
            ))}
            {pendingOrders.length === 0 && <p className="text-gray-400 text-center mt-10">No hay pedidos pendientes</p>}
          </div>
        </div>

        {/* Column 2: En Cocina */}
        <div className="bg-orange-50 rounded-xl p-4 shadow-inner flex flex-col">
          <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
            <span className="bg-orange-500 w-3 h-3 rounded-full mr-2"></span>
            En Cocina ({cookingOrders.length})
          </h2>
          <div className="flex-1 overflow-y-auto pr-2">
            {cookingOrders.map(order => (
              <OrderCard 
                key={order.orderId} 
                order={order} 
                onAction={handleFinishCooking}
                actionLabel="Terminar Orden"
                variant="done"
              />
            ))}
            {cookingOrders.length === 0 && <p className="text-gray-400 text-center mt-10">No hay pedidos en cocina</p>}
          </div>
        </div>

        {/* Column 3: Listos */}
        <div className="bg-green-50 rounded-xl p-4 shadow-inner flex flex-col">
          <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center">
            <span className="bg-green-500 w-3 h-3 rounded-full mr-2"></span>
            Listos para Empaque ({cookedOrders.length})
          </h2>
          <div className="flex-1 overflow-y-auto pr-2">
            {cookedOrders.map(order => (
              <OrderCard 
                key={order.orderId} 
                order={order} 
                // No action for cooked orders in Kitchen view
              />
            ))}
            {cookedOrders.length === 0 && <p className="text-gray-400 text-center mt-10">No hay pedidos listos</p>}
          </div>
        </div>

      </div>
    </div>
  );
};

export default KitchenDashboard;
