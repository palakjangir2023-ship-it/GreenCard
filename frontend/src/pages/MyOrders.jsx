import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { Package, Truck, CheckCircle, Clock, ShoppingBag, ArrowRight } from 'lucide-react';

const MyOrders = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/orders/userorders', {
                headers: { token }
            });
            if (response.data.success) {
                setOrders(response.data.orders);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchOrders();
    }, [token]);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered': return <CheckCircle className="text-green-500" size={20} />;
            case 'Shipped': return <Truck className="text-blue-500" size={20} />;
            case 'Pending': return <Clock className="text-orange-500" size={20} />;
            default: return <Clock className="text-gray-500" size={20} />;
        }
    };

    if (loading) return (
        <div className="container mx-auto px-4 py-20 text-center">
            <div className="animate-pulse flex flex-col items-center">
                <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
                <div className="h-4 w-48 bg-gray-200 rounded"></div>
            </div>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-green-50 rounded-2xl text-green-cart">
                    <ShoppingBag size={28} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
                    <p className="text-gray-500">Track and manage your recent purchases</p>
                </div>
            </div>

            {orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-gray-100">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                        <Package size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-700 mb-2">No orders found</h3>
                    <p className="text-gray-500 mb-8">You haven't placed any orders yet. Start shopping to see them here!</p>
                    <button className="bg-green-cart text-white px-8 py-3 rounded-full font-bold hover:bg-green-cart-dark transition-all">
                        Browse Products
                    </button>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-50 transition-all duration-300">
                            {/* Order Header */}
                            <div className="p-6 bg-gray-50 border-b flex flex-wrap justify-between items-center gap-4">
                                <div className="flex gap-8">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order Placed</p>
                                        <p className="font-semibold text-gray-700">{new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Amount</p>
                                        <p className="font-bold text-green-cart">₹{order.totalAmount}</p>
                                    </div>
                                    <div className="hidden sm:block">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Ship To</p>
                                        <p className="font-semibold text-gray-700">{order.address?.city || 'Default City'}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order #</p>
                                    <p className="text-sm font-medium text-gray-500">{order._id.slice(-8).toUpperCase()}</p>
                                </div>
                            </div>

                            {/* Order Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-2 mb-6 px-3 py-1 bg-gray-100 rounded-full w-fit">
                                    {getStatusIcon(order.status)}
                                    <span className="text-sm font-bold text-gray-700">{order.status}</span>
                                </div>

                                <div className="divide-y divide-gray-50">
                                    {order.products.map((item, idx) => (
                                        <div key={idx} className="py-4 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 bg-gray-50 rounded-xl border flex items-center justify-center p-1 overflow-hidden">
                                                    {/* We might not have product images in the order history if they were deleted, but we'll try to use a placeholder or the name */}
                                                    {item.productId?.image ? (
                                                        <img src={item.productId.image} alt="" className="w-full h-full object-cover rounded-lg" />
                                                    ) : (
                                                        <Package className="text-gray-300" size={24} />
                                                    )}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-800">{item.productId?.name || 'Product'}</h4>
                                                    <p className="text-sm text-gray-500">Qty: {item.quantity} • ₹{item.price}</p>
                                                </div>
                                            </div>
                                            <button className="text-green-cart font-bold text-sm hover:underline flex items-center gap-1">
                                                Buy Again <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Order Footer */}
                            <div className="px-6 py-4 bg-gray-50/50 border-t flex justify-end gap-3">
                                <button className="px-5 py-2 text-sm font-bold text-gray-600 hover:bg-white rounded-xl border border-transparent hover:border-gray-200 transition-all">Track Order</button>
                                <button className="px-5 py-2 text-sm font-bold text-green-cart bg-green-50 hover:bg-green-100 rounded-xl transition-all">View Details</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrders;
