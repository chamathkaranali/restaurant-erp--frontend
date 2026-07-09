import React, { useState, useEffect } from 'react';
import axios from 'axios'; // API එකෙන් ඩේටා ගන්න

export default function MenuManagement() {
  const [menuItems, setMenuItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: '', price: '', category: '', available: true });

  // 1. Docker Backend එකෙන් දැනට තියෙන Menu ටික ලෝඩ් කරගන්න
  useEffect(() => {
    axios.get('http://localhost:8080/api/menu') // ඔයාලගේ backend API path එක දාන්න
      .then(res => setMenuItems(res.data))
      .catch(err => console.error("Error fetching menu:", err));
  }, []);

  // 2. අලුත් Menu Item එකක් Database එකට එකතු කරන්න
  const handleAddItem = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/api/menu', newItem)
      .then(res => {
        setMenuItems([...menuItems, res.data]); // Table එකට අලුත් එක එකතු කරනවා
        setNewItem({ name: '', price: '', category: '', available: true }); // Form එක clear කරනවා
      })
      .catch(err => console.error("Error adding item:", err));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Menu Management</h1>

      {/* --- FORM: Add New Menu Item --- */}
      <form onSubmit={handleAddItem} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input 
          type="text" 
          placeholder="Item Name (e.g., Fried Rice)" 
          value={newItem.name}
          onChange={(e) => setNewItem({...newItem, name: e.target.value})}
          className="border p-2 rounded" required 
        />
        <input 
          type="number" 
          placeholder="Price (LKR)" 
          value={newItem.price}
          onChange={(e) => setNewItem({...newItem, price: e.target.value})}
          className="border p-2 rounded" required 
        />
        <select 
          value={newItem.category}
          onChange={(e) => setNewItem({...newItem, category: e.target.value})}
          className="border p-2 rounded" required
        >
          <option value="">Select Category</option>
          <option value="rice">Rice</option>
          <option value="beverages">Beverages</option>
          <option value="desserts">Desserts</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded font-semibold hover:bg-blue-700 transition">
          + Add Item
        </button>
      </form>

      {/* --- TABLE: Display Menu Items --- */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="p-4 font-semibold text-gray-700">Item Name</th>
              <th className="p-4 font-semibold text-gray-700">Category</th>
              <th className="p-4 font-semibold text-gray-700">Price</th>
              <th className="p-4 font-semibold text-gray-700">Status</th>
              <th className="p-4 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-gray-600 capitalize">{item.category}</td>
                <td className="p-4 font-semibold">Rs. {item.price}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs ${item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {item.available ? 'Available' : 'Out of Stock'}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-red-600 hover:text-red-900 font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}