import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { LayoutGrid, List, Trash2, Edit2, Search, X, Save } from 'lucide-react';

const MyProducts = () => {
    const { token, backendUrl, fetchProducts: refreshGlobal } = useContext(ShopContext);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingProduct, setEditingProduct] = useState(null);
    const [updating, setUpdating] = useState(false);

    const fetchVendorProducts = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/vendors/products', {
                headers: { token }
            });
            if (response.data.success) {
                setProducts(response.data.products);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchVendorProducts();
    }, [token, backendUrl]);

    const handleDelete = async (productId) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                const response = await axios.post(backendUrl + '/api/vendors/delete-product', { productId }, { headers: { token } });
                if (response.data.success) {
                    fetchVendorProducts();
                    refreshGlobal();
                }
            } catch (error) {
                alert("Error deleting product");
            }
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setUpdating(true);
        try {
            const response = await axios.post(backendUrl + '/api/vendors/update-product', {
                productId: editingProduct._id,
                ...editingProduct
            }, { headers: { token } });
            
            if (response.data.success) {
                setEditingProduct(null);
                fetchVendorProducts();
                refreshGlobal();
            }
        } catch (error) {
            alert("Error updating product");
        } finally {
            setUpdating(false);
        }
    };

    if(loading) return <div className="p-8 text-center text-gray-500">Loading your stock...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative w-full max-w-md">
                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                       <Search size={18} />
                   </div>
                   <input 
                       className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-cart focus:border-green-cart focus:bg-white outline-none transition-all" 
                       placeholder="Search through your products..." 
                   />
                </div>
                <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl">
                    <button className="p-2 bg-white rounded-xl shadow-sm text-green-cart"><LayoutGrid size={20}/></button>
                    <button className="p-2 text-gray-400"><List size={20}/></button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
                {products.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-gray-500 border-2 border-dashed rounded-3xl">
                        No products added yet. Start by adding your first product!
                    </div>
                ) : (
                    products.map((item) => (
                        <div key={item._id} className="group bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-green-cart/5 transition-all duration-300 relative">
                           <div className="relative h-48 overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 flex gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
                                    <button 
                                        onClick={() => setEditingProduct(item)}
                                        className="p-2 bg-white/90 backdrop-blur rounded-xl text-blue-500 shadow-xl hover:bg-white transition-colors"
                                    >
                                        <Edit2 size={16}/>
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(item._id)}
                                        className="p-2 bg-white/90 backdrop-blur rounded-xl text-red-500 shadow-xl hover:bg-white transition-colors"
                                    >
                                        <Trash2 size={16}/>
                                    </button>
                                </div>
                                <div className="absolute bottom-4 left-4">
                                     <span className="px-3 py-1 bg-green-cart text-white text-xs font-bold rounded-full shadow-sm">{item.category}</span>
                                </div>
                           </div>
                           <div className="p-5">
                                <div className="flex justify-between items-start gap-2">
                                    <h3 className="font-bold text-gray-800 line-clamp-1 group-hover:text-green-cart transition-colors">{item.name}</h3>
                                    {item.netQuantity && (
                                        <span className="shrink-0 text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">{item.netQuantity}</span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-500 line-clamp-2 mt-2 h-10">{item.description}</p>
                                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                    <span className="text-xl font-bold text-green-cart">₹{item.price}</span>
                                    <span className="text-xs text-gray-400">Added on: {new Date(item.date).toLocaleDateString()}</span>
                                </div>
                           </div>
                        </div>
                    ))
                )}
            </div>

            {/* Edit Modal */}
            {editingProduct && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-800">Edit Product</h3>
                            <button onClick={() => setEditingProduct(null)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><X size={20}/></button>
                        </div>
                        <form onSubmit={handleUpdate} className="p-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-600">Product Name</label>
                                <input 
                                    required
                                    className="w-full px-4 py-2 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-cart/20 outline-none"
                                    value={editingProduct.name}
                                    onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-600">Price (₹)</label>
                                    <input 
                                        required type="number"
                                        className="w-full px-4 py-2 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-cart/20 outline-none"
                                        value={editingProduct.price}
                                        onChange={e => setEditingProduct({...editingProduct, price: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-600">Category</label>
                                    <select 
                                        className="w-full px-4 py-2 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-cart/20 outline-none"
                                        value={editingProduct.category}
                                        onChange={e => setEditingProduct({...editingProduct, category: e.target.value})}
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
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-600">Net Quantity (e.g. 500g, 1 kg, 250ml)</label>
                                <input 
                                    required
                                    className="w-full px-4 py-2 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-cart/20 outline-none"
                                    value={editingProduct.netQuantity || ""}
                                    onChange={e => setEditingProduct({...editingProduct, netQuantity: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-600">Description</label>
                                <textarea 
                                    rows="3"
                                    className="w-full px-4 py-2 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-cart/20 outline-none"
                                    value={editingProduct.description}
                                    onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-600">Image URL</label>
                                <input 
                                    className="w-full px-4 py-2 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-green-cart/20 outline-none"
                                    value={editingProduct.image}
                                    onChange={e => setEditingProduct({...editingProduct, image: e.target.value})}
                                />
                            </div>
                            <div className="pt-4 flex gap-3">
                                <button type="button" onClick={() => setEditingProduct(null)} className="flex-1 py-3 border border-gray-200 rounded-xl font-bold hover:bg-gray-50">Cancel</button>
                                <button 
                                    disabled={updating}
                                    type="submit" 
                                    className="flex-1 py-3 bg-green-cart text-white rounded-xl font-bold hover:bg-green-cart-dark shadow-lg shadow-green-cart/20 flex items-center justify-center gap-2"
                                >
                                    {updating ? 'Updating...' : <><Save size={20}/> Save Changes</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyProducts;
