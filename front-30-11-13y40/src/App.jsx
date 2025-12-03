import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

import KitchenDashboard from './pages/KitchenDashboard';

// Placeholder components for Phase 2
const PackingDashboard = () => <div className="p-8 text-2xl">📦 Packing Dashboard (Proximamente)</div>;
const DeliveryDashboard = () => <div className="p-8 text-2xl">🛵 Delivery Dashboard (Proximamente)</div>;

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes */}
        <Route path="/cocina" element={
          <ProtectedRoute>
            <KitchenDashboard />
          </ProtectedRoute>
        } />
        <Route path="/empaque" element={
          <ProtectedRoute>
            <PackingDashboard />
          </ProtectedRoute>
        } />
        <Route path="/delivery" element={
          <ProtectedRoute>
            <DeliveryDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
