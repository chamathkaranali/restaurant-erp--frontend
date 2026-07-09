import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import Inventory from './components/Inventory/Inventory';
import Menu from './components/Menu/Menu';

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Dashboard and its Nested Routes */}
        <Route path="/dashboard" element={<Dashboard />}>
          
          {/* 1. Menu Management Page */}
          <Route path="menu" element={<Menu />} />
          
          {/* 2. Inventory Page */}
          <Route path="inventory" element={<Inventory />} />

          {/* 3. තවම හදලා නැති පේජස් (Error එක නැති කරන්න තාවකාලිකව දාපු ඒවා) */}
          <Route path="home" element={<div className="p-6 text-white text-2xl">Dashboard Home Component Coming Soon...</div>} />
          <Route path="products" element={<div className="p-6 text-white text-2xl">Products Component Coming Soon...</div>} />
          <Route path="inventory-logs" element={<div className="p-6 text-white text-2xl">Inventory Logs Component Coming Soon...</div>} />
          <Route path="users" element={<div className="p-6 text-white text-2xl">User Control Component Coming Soon...</div>} />

          {/* කෙනෙක් නිකන්ම /dashboard ආවොත් කෙලින්ම Menu එකට Redirect කරනවා */}
          <Route index element={<Navigate to="menu" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;