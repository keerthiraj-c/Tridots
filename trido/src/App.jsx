// App.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';

import Header from './Header';
import Home from './Home';
import Footer from './Footer';
import Banner from './Banner';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', image: '' });
  const [editingId, setEditingId] = useState(null);


  const fetchProducts = async () => {
    const res = await axios.get('/api/products');
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`/api/products/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post('/api/products', form);
    }
    setForm({ name: '', price: '', description: '', image: '' });
    fetchProducts();
  };


  const handleEdit = (product) => {
    setForm(product);
    setEditingId(product.id);
  };


  const handleDelete = async (id) => {
    if (window.confirm('Delete this product?')) {
      await axios.delete(`/api/products/${id}`);
      fetchProducts();
    }
  };

  return (
    <>
    <Banner/>
      <Header />

      <Home />

      {/* CRUD Section - Product Management */}
      <div className="bg-gray-50 p-8 rounded-3xl mt-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Product Management (CRUD)</h2>

        {/* Add/Edit Form */}
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow mb-10 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            {editingId ? 'Update Product' : 'Add New Product'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              name="name" 
              placeholder="Product Name" 
              value={form.name} 
              onChange={handleChange} 
              required 
              className="border p-3 rounded-lg" 
            />
            <input 
              type="number" 
              name="price" 
              placeholder="Price" 
              value={form.price} 
              onChange={handleChange} 
              required 
              className="border p-3 rounded-lg" 
            />
            <input 
              type="text" 
              name="image" 
              placeholder="Image URL" 
              value={form.image} 
              onChange={handleChange} 
              className="border p-3 rounded-lg md:col-span-2" 
            />
            <textarea 
              name="description" 
              placeholder="Description" 
              value={form.description} 
              onChange={handleChange} 
              rows="3" 
              className="border p-3 rounded-lg md:col-span-2" 
            />
          </div>
          <button 
            type="submit" 
            className="mt-6 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold w-full"
          >
            {editingId ? 'Update Product' : 'Add Product'}
          </button>
        </form>

        {/* Products List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border rounded-2xl overflow-hidden shadow">
              <img 
                src={product.image || "https://picsum.photos/300/200"} 
                className="w-full h-48 object-cover" 
                alt={product.name}
              />
              <div className="p-4">
                <h4 className="font-bold text-lg">{product.name}</h4>
                <p className="text-red-600 font-semibold">₹{product.price}</p>
                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{product.description}</p>
                <div className="flex gap-2 mt-4">
                  <button 
                    onClick={() => handleEdit(product)} 
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)} 
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;