import React, { useState } from 'react';
import './Dashboard.css';
import { NavLink, Outlet } from 'react-router-dom';

const Dashboard = () => {
  // සරල Invoice State එකක් (දකුණු පැත්තේ පෙන්වීමට)
  const [invoiceItems, setInvoiceItems] = useState([]);

  const [paymentMethod, setPaymentMethod] = useState('Cash');

  // Sub Total සහ Tax හැදීම
  const subTotal = invoiceItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const tax = 5; // Fixed tax for example
  const total = subTotal + tax;

  return (
    <div className="flex h-screen overflow-hidden dashboard-container text-black">
      
      {/* 1. LEFT SIDEBAR (Modules) */}
      <div className="w-64 sidebar-panel flex flex-col justify-between p-6">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 px-2">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-black font-black">f</div>
            <span className="text-xl font-bold tracking-tight text-white">foodi<span className="text-amber-300">slice</span> <span className="text-xs bg-white/10 text-white px-1.5 py-0.5 rounded ml-1 border border-white/10">ERP</span></span>
          </div>

          {/* Navigation Links */}
          {/* Navigation Links */}
      <nav className="space-y-2">
        <NavLink 
          to="/dashboard/home"
          className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-amber-400 text-white shadow-md' : 'text-white/75 hover:bg-white/10'}`}
        >
          📊 <span>Dashboard</span>
        </NavLink>

        <NavLink 
          to="/dashboard/menu"
          className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-amber-400 text-white shadow-md' : 'text-white/75 hover:bg-white/10'}`}
        >
          🍔 <span>Menu Management</span>
        </NavLink>

        <NavLink 
          to="/dashboard/products"
          className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-amber-400 text-white shadow-md' : 'text-white/75 hover:bg-white/10'}`}
        >
          📦 <span>Product & Stock</span>
        </NavLink>

        <NavLink 
          to="/dashboard/inventory-logs"
          className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-amber-400 text-white shadow-md' : 'text-white/75 hover:bg-white/10'}`}
        >
          📄 <span>Inventory Logs</span>
        </NavLink>

        <NavLink 
          to="/dashboard/users"
          className={({ isActive }) => `w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${isActive ? 'bg-amber-400 text-white shadow-md' : 'text-white/75 hover:bg-white/10'}`}
        >
          👥 <span>User Control (Staff)</span>
        </NavLink>
      </nav>
        </div>

        {/* User Profile Info (Bottom of Sidebar) */}
        <div className="flex items-center gap-3 p-2 bg-white/5 rounded-xl border border-white/10">
          <div className="w-10 h-10 bg-amber-400 rounded-full overflow-hidden flex items-center justify-center font-bold text-black">DB</div>
          <div>
            <h4 className="text-sm font-bold text-white">David Brown</h4>
            <p className="text-xs text-amber-200">Admin Mode</p>
          </div>
        </div>
      </div>

      {/* CENTER & RIGHT CONTAINER */}
      <div className="flex-1 flex overflow-hidden dashboard-stage">
        
        {/* 2. CENTER MAIN SECTION (Dashboard & Overview) */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6">
          <div className="command-header rounded-[28px] p-6 md:p-7 text-white">
            <div className="flex items-start justify-between gap-6 flex-wrap">
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-amber-200 font-bold mb-2">Restaurant ERP Control Room</p>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight max-w-2xl">
                  Run orders, stock, and billing from one focused workspace.
                </h2>
                <p className="mt-3 text-sm md:text-base text-white/70 max-w-xl">
                  A cleaner, more operational interface with a darker sidebar and bright status cues for faster scanning.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 min-w-[220px] stats-dock">
                <div className="dock-chip">
                  <span className="text-xs uppercase tracking-wider">Open Orders</span>
                  <strong>18</strong>
                </div>
                <div className="dock-chip">
                  <span className="text-xs uppercase tracking-wider">Alerts</span>
                  <strong>4</strong>
                </div>
                <div className="dock-chip col-span-2">
                  <span className="text-xs uppercase tracking-wider">Revenue</span>
                  <strong>$1,240</strong>
                </div>
              </div>
            </div>
          </div>
          
          {/* Top Bar (Search & Filter) */}
          <div className="flex justify-between items-center gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-black">System Overview</h1>
                <p className="text-sm text-zinc-500 mt-1">A live command view for restaurant operations</p>
              </div>
            <div className="flex gap-3 flex-wrap">
              <input 
                type="text" 
                placeholder="Search products, orders..." 
                className="px-4 py-2 border border-zinc-300 bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 w-64 shadow-sm"
              />
              <button className="px-4 py-2 bg-black text-white font-semibold rounded-xl text-sm shadow-md hover:bg-zinc-900 transition-all">
                🔍 Filter
              </button>
            </div>
          </div>

          {/* Recent Transactions Table (Products Grid එක වෙනුවට ERP එකකට ගැළපෙන කොටස) */}
          <div className="panel-card flex-1">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-black">Recent Terminal Orders</h3>
              <button className="text-sm font-bold text-amber-700 hover:underline">View All</button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500 text-xs font-bold uppercase tracking-wider">
                    <th className="pb-3">Order ID</th>
                    <th className="pb-3">Items</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-zinc-100">
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* 3. RIGHT SIDE PANEL (POS / Quick Invoice) */}
        <div className="w-96 right-panel p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-black mb-4 tracking-tight">Live Billing (POS)</h3>
            
            {/* Invoice Items List */}
            <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1 custom-scrollbar">
              {invoiceItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-3 invoice-chip">
                  <div>
                    <h4 className="text-sm font-bold text-black">{item.name}</h4>
                    <span className="text-xs font-semibold text-amber-700">${item.price} × {item.qty}</span>
                  </div>
                  <span className="text-sm font-bold text-black">${item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <hr className="my-5 border-zinc-200" />

            {/* Calculations */}
            <div className="space-y-2 text-sm font-medium text-zinc-600">
              <div className="flex justify-between">
                <span>Sub Total</span>
                <span className="text-black font-bold">${subTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Govt Tax (Fixed)</span>
                <span className="text-black font-bold">${tax}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-black pt-2 border-t border-dashed border-zinc-200">
                <span>Total Amount</span>
                <span className="text-amber-700 font-black">${total}</span>
              </div>
            </div>

            <hr className="my-5 border-zinc-200" />

            {/* ERP Style Payment Methods */}
            <div>
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-2">Select Payment Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {['Cash', 'Card', 'Credit'].map((mode) => (
                  <button 
                    key={mode}
                    onClick={() => setPaymentMethod(mode)}
                    className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                      paymentMethod === mode 
                        ? 'bg-amber-400 text-black border-amber-400 shadow-md' 
                        : 'bg-white text-zinc-700 border-zinc-300 hover:bg-amber-50'
                    }`}
                  >
                    {mode === 'Cash' ? '💵 ' : mode === 'Card' ? '💳 ' : '📝 '}
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button className="w-full py-4 bg-amber-400 hover:bg-amber-500 text-black font-extrabold rounded-2xl shadow-lg shadow-amber-400/20 transition-all text-sm mt-4">
            🖨️ Print Invoice & Settle
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;