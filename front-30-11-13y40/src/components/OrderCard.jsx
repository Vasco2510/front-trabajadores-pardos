import React from 'react';

const OrderCard = ({ order, onAction, actionLabel, variant = 'default', showTimer = false }) => {
  const { orderId, items, total, status, createdAt } = order;

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(amount);
  };

  // Format time
  const formatTime = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
  };

  // Status Badge Colors
  const getStatusColor = (status) => {
    switch (status) {
      case 'CREATED': return 'bg-blue-100 text-blue-800';
      case 'COOKING': return 'bg-orange-100 text-orange-800';
      case 'PACKAGING': return 'bg-yellow-100 text-yellow-800';
      case 'DELIVERY': return 'bg-indigo-100 text-indigo-800';
      case 'DELIVERED': return 'bg-green-100 text-green-800';
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 border-l-4 border-pardos-primary hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800">#{orderId ? orderId.slice(-6) : '???'}</h3>
          <span className="text-xs text-gray-500">{formatTime(createdAt)}</span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(status)}`}>
          {status}
        </span>
      </div>

      <div className="mb-4 border-t border-b border-gray-100 py-2">
        <ul className="space-y-1">
          {items.map((item, index) => (
            <li key={index} className="text-sm text-gray-700 flex justify-between">
              <span>{item.qty}x {item.productId}</span>
              <span className="font-medium">{formatCurrency(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-between items-center mt-2">
        <span className="font-bold text-lg text-pardos-primary">{formatCurrency(total)}</span>
        
        {onAction && (
          <button
            onClick={() => onAction(order)}
            className={`px-4 py-2 rounded-md text-sm font-bold text-white transition-colors ${
              variant === 'done' 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-pardos-primary hover:bg-red-700'
            }`}
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderCard;
