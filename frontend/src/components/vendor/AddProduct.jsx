import React, { useState, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { Plus, Image as ImageIcon, CheckCircle, Loader2 } from 'lucide-react';

const AddProduct = () => {
    const { token, backendUrl, fetchProducts } = useContext(ShopContext);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const [form, setForm] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Vegetables',
        image: '',
        netQuantity: ''
    });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const response = await axios.post(backendUrl + '/api/vendors/add-product', form, {
                headers: { token }
            });
            if (response.data.success) {
                setSuccess(true);
                setForm({ name: '', description: '', price: '', category: 'Vegetables', image: '', netQuantity: '' });
                fetchProducts(); // Refresh the product list for all users
                setTimeout(() => setSuccess(false), 3000);
            } else {
                setError(response.data.message);
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-6">
            <h2 className="text-xl font-bold mb-8 text-gray-800 flex items-center gap-2">
                <Plus size={24} className="text-green-cart" /> Add New Product
            </h2>

            {success && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 border border-green-100 rounded-2xl flex items-center gap-3 animate-bounce">
                    <CheckCircle size={20} /> Product Added Successfully!
                </div>
            )}

            <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Product Name</label>
                        <input 
                            required value={form.name} 
                            onChange={e => setForm({...form, name: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all" 
                            placeholder="e.g. Fresh Organic Banana" 
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Price (₹)</label>
                        <input 
                            required type="number" value={form.price} 
                            onChange={e => setForm({...form, price: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all" 
                            placeholder="12.99" 
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Category</label>
                        <select 
                            value={form.category} 
                            onChange={e => setForm({...form, category: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all"
                        >
                            <option>Vegetables</option>
                            <option>Fruits</option>
                            <option>Drinks</option>
                            <option>Instant Food</option>
                            <option>Dairy</option>
                            <option>Bakery</option>
                            <option>Grains</option>
                            <option>Meat</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700">Net Quantity (e.g. 500g, 1 kg, 250ml)</label>
                        <input 
                            required value={form.netQuantity} 
                            onChange={e => setForm({...form, netQuantity: e.target.value})}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all" 
                            placeholder="e.g. 1 kg" 
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Description</label>
                    <textarea 
                        required rows="4" value={form.description} 
                        onChange={e => setForm({...form, description: e.target.value})}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all" 
                        placeholder="Detail information about the organic nature, freshness, etc."
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Product Image URL</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                           <ImageIcon size={20} />
                        </div>
                        <input 
                            required value={form.image} 
                            onChange={e => setForm({...form, image: e.target.value})}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all" 
                            placeholder="https://..." 
                        />
                    </div>
                </div>

                <button 
                    disabled={loading}
                    className="w-full py-4 bg-green-cart hover:bg-green-cart-dark text-white rounded-2xl font-bold transition-all shadow-lg shadow-green-cart/20 flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="animate-spin" size={24} /> : 'Publish Product'}
                </button>
            </form>
        </div>
    );
};

export default AddProduct;
