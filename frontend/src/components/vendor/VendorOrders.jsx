import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { ShoppingBag, ChevronRight, CheckCircle, Clock, Package, XCircle, Check } from 'lucide-react';

const VendorOrders = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [riders, setRiders] = useState([]);
    const [selectedRiders, setSelectedRiders] = useState({});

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

    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            const response = await axios.post(
                backendUrl + '/api/vendors/update-status',
                { orderId, status: newStatus },
                { headers: { token } }
            );
            if (response.data.success) {
                setOrders((prevOrders) =>
                    prevOrders.map((order) =>
                        order._id === orderId ? { ...order, status: newStatus, payment: newStatus === 'Delivered' ? true : order.payment } : order
                    )
                );
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.log(error);
            alert('Error updating order status');
        }
    };

    const fetchRiders = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/vendors/riders', {
                headers: { token }
            });
            if (response.data.success) {
                setRiders(response.data.riders);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleAssignRider = async (orderId) => {
        const riderId = selectedRiders[orderId];
        if (!riderId) {
            alert('Please select a rider first');
            return;
        }

        try {
            const response = await axios.post(
                backendUrl + '/api/vendors/assign-rider',
                { orderId, riderId },
                { headers: { token } }
            );
            if (response.data.success) {
                const assignedRiderObj = riders.find(r => r._id === riderId);
                setOrders((prevOrders) =>
                    prevOrders.map((order) =>
                        order._id === orderId 
                            ? { ...order, status: 'Assigned', deliveryPartnerId: assignedRiderObj } 
                            : order
                    )
                );
                alert('Rider assigned successfully!');
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.log(error);
            alert('Error assigning rider');
        }
    };

    useEffect(() => {
        if (token) {
            fetchOrders();
            fetchRiders();
        }
    }, [token, backendUrl]);

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Pending': return 'bg-orange-50 text-orange-600 border-orange-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
            case 'Confirmed': return 'bg-purple-50 text-purple-650 border-purple-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
            case 'Assigned': return 'bg-blue-50 text-blue-600 border-blue-100 px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5';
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
                                
                                <div className="flex flex-wrap items-center gap-4">
                                    <span className={getStatusStyles(order.status)}>
                                        {['Pending', 'Cancelled'].includes(order.status) ? <Clock size={12}/> : <CheckCircle size={12}/>}
                                        {order.status}
                                    </span>

                                    <div className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200/60 rounded-2xl px-3 py-1 transition-all">
                                        <span className="text-[11px] font-bold text-gray-400">Change:</span>
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                            className="bg-transparent text-gray-700 text-xs font-bold focus:outline-none cursor-pointer py-0.5"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Confirmed">Confirmed</option>
                                            <option value="Assigned">Assigned (Rider)</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </div>

                                    <span className="bg-gray-50 text-gray-500 px-4 py-2 text-xs font-bold rounded-full border border-gray-100">
                                        Payment: {order.paymentMethod}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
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

                                    {/* Delivery Rider Section */}
                                    <div className="pt-4 border-t border-dashed border-gray-100 space-y-2">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Delivery Assignment</p>
                                        {order.deliveryPartnerId ? (
                                            <div className="bg-green-50/50 border border-green-100 rounded-2xl p-3 flex items-center justify-between">
                                                <div>
                                                    <p className="text-xs font-bold text-gray-800">🛵 {order.deliveryPartnerId.name}</p>
                                                    <p className="text-[10px] text-gray-500">{order.deliveryPartnerId.email}</p>
                                                </div>
                                                <span className="text-[10px] font-black uppercase text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                                                    Assigned
                                                </span>
                                            </div>
                                        ) : (
                                            ['Pending', 'Confirmed'].includes(order.status) ? (
                                                <div className="flex gap-2 items-center">
                                                    <select
                                                        value={selectedRiders[order._id] || ''}
                                                        onChange={(e) => setSelectedRiders({ ...selectedRiders, [order._id]: e.target.value })}
                                                        className="flex-grow px-3 py-2 border rounded-xl text-xs bg-white focus:outline-none focus:ring-1 focus:ring-green-cart focus:border-green-cart"
                                                    >
                                                        <option value="">Select Rider</option>
                                                        {riders.map((r) => (
                                                            <option key={r._id} value={r._id}>{r.name} ({r.email})</option>
                                                        ))}
                                                    </select>
                                                    <button
                                                        onClick={() => handleAssignRider(order._id)}
                                                        className="bg-green-cart hover:bg-green-cart-dark text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                                                    >
                                                        Assign
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="text-xs text-gray-400 italic">No rider assigned for this status.</p>
                                            )
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1 self-end">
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
