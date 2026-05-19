import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { ShoppingBag, ChevronRight, CheckCircle, Clock, Package } from 'lucide-react';

const VendorOrders = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/vendors/orders', {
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
    }, [token, backendUrl]);

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Pending': return 'bg-orange-50 text-orange-600 border-orange-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
            case 'Delivered': return 'bg-green-50 text-green-600 border-green-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
            case 'Cancelled': return 'bg-red-50 text-red-600 border-red-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
            default: return 'bg-gray-50 text-gray-600 border-gray-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
        }
    };

    if(loading) return <div className="p-8 text-center text-gray-500">Retrieving your latest orders...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold mb-8 text-gray-800 flex items-center gap-2">
                <ShoppingBag size={24} className="text-green-cart" /> Order Influx
            </h2>

            {orders.length === 0 ? (
                <div className="py-24 text-center text-gray-500 border-2 border-dashed rounded-3xl">
                    <Package size={48} className="mx-auto text-gray-200 mb-4" />
                    No orders have been placed for your items yet.
                </div>
            ) : (
                <div className="grid gap-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white border hover:border-green-cart/30 hover:shadow-xl transition-all duration-300 rounded-3xl p-6 relative group">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-dashed border-gray-100">
                                <div className="flex items-center gap-4">
                                     <div className="p-4 bg-gray-50 rounded-2xl text-gray-400 group-hover:bg-green-50 group-hover:text-green-cart transition-colors">
                                         <Clock size={24} />
                                     </div>
                                     <div>
                                         <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Order ID</p>
                                         <p className="font-bold text-gray-800">#{order._id.toString().slice(-8).toUpperCase()}</p>
                                     </div>
                                </div>
                                
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className={getStatusStyles(order.status)}>
                                        {order.status === 'Pending' ? <Clock size={12}/> : <CheckCircle size={12}/>}
                                        {order.status}
                                    </span>
                                    <span className="bg-gray-50 text-gray-500 px-4 py-2 text-xs font-bold rounded-full border border-gray-100">
                                        Payment: {order.paymentMethod}
                                    </span>
                                    <button className="p-2 hover:bg-green-50 text-green-cart rounded-full transition-colors"><ChevronRight size={24}/></button>
                                </div>
                            </div>

                            <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                                <div className="space-y-4">
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Purchased Items</p>
                                    {order.products.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 items-center">
                                            <div className="w-12 h-12 rounded-xl bg-gray-50 overflow-hidden shrink-0 border border-gray-100">
                                                <img src={item.productId?.image} className="w-full h-full object-cover" alt={item.productId?.name} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-gray-800">{item.productId?.name}</p>
                                                <p className="text-xs text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <p className="text-xs font-semibold text-gray-400">Total Revenue from Order</p>
                                    <p className="text-3xl font-extrabold text-green-cart tracking-tighter">₹{order.totalAmount}</p>
                                    <p className="text-xs text-gray-400 mt-2">Ordered on {new Date(order.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default VendorOrders;
