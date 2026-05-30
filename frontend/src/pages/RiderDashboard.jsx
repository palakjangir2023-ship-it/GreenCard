import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { 
    Truck, 
    Navigation, 
    CheckCircle, 
    XCircle, 
    Clock, 
    Package, 
    DollarSign, 
    MapPin, 
    Phone,
    User,
    ChevronRight,
    Play
} from 'lucide-react';

const RiderDashboard = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusUpdating, setStatusUpdating] = useState(null);

    const fetchAssignedOrders = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/riders/orders', {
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
        if (token) fetchAssignedOrders();
    }, [token, backendUrl]);

    const handleUpdateStatus = async (orderId, newStatus) => {
        setStatusUpdating(orderId);
        try {
            const response = await axios.post(
                backendUrl + '/api/riders/update-status',
                { orderId, status: newStatus },
                { headers: { token } }
            );
            if (response.data.success) {
                // Update local state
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
            alert('Error updating delivery status');
        } finally {
            setStatusUpdating(null);
        }
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Assigned': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Delivered': return 'bg-green-50 text-green-600 border-green-100';
            case 'Cancelled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-gray-50 text-gray-600 border-gray-100';
        }
    };

    // Calculate delivery stats
    const stats = {
        total: orders.length,
        active: orders.filter(o => o.status === 'Assigned').length,
        completed: orders.filter(o => o.status === 'Delivered').length,
        cashToCollect: orders
            .filter(o => o.status === 'Delivered' && o.paymentMethod === 'COD')
            .reduce((acc, curr) => acc + curr.totalAmount, 0)
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Retrieving assigned deliveries...</div>;

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-6 border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-50 text-green-cart rounded-2xl">
                        <Truck size={30} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">Rider Dashboard</h1>
                        <p className="text-xs text-gray-400 mt-1">Manage and track your delivery assignments</p>
                    </div>
                </div>
                <button 
                    onClick={() => { setLoading(true); fetchAssignedOrders(); }}
                    className="px-4 py-2 text-xs font-bold text-green-700 bg-green-50 border border-green-100 rounded-xl hover:bg-green-100 transition-all"
                >
                    Refresh Deliveries
                </button>
            </div>

            {/* Delivery Partner Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border rounded-3xl p-6 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl"><Package size={24} /></div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Runs</p>
                        <p className="text-2xl font-black text-gray-800">{stats.total}</p>
                    </div>
                </div>
                <div className="bg-white border rounded-3xl p-6 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl"><Clock size={24} /></div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">In Progress</p>
                        <p className="text-2xl font-black text-gray-800">{stats.active}</p>
                    </div>
                </div>
                <div className="bg-white border rounded-3xl p-6 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-green-50 text-green-500 rounded-2xl"><CheckCircle size={24} /></div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Completed</p>
                        <p className="text-2xl font-black text-gray-800">{stats.completed}</p>
                    </div>
                </div>
                <div className="bg-white border rounded-3xl p-6 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-500 rounded-2xl"><DollarSign size={24} /></div>
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Cash Collected</p>
                        <p className="text-2xl font-black text-gray-800">₹{stats.cashToCollect}</p>
                    </div>
                </div>
            </div>

            {/* Assigned Orders List */}
            <div className="space-y-6">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Navigation size={20} className="text-green-cart" /> Assignment Inbox
                </h2>

                {orders.length === 0 ? (
                    <div className="py-24 text-center text-gray-400 border-2 border-dashed rounded-3xl bg-white border-gray-100">
                        <Truck size={48} className="mx-auto text-gray-200 mb-4" />
                        No delivery runs have been assigned to you yet.
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white border rounded-3xl p-6 hover:shadow-xl hover:border-green-cart/20 transition-all duration-300 relative group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-dashed border-gray-100">
                                    <div className="flex items-center gap-4">
                                        <div className="p-4 bg-gray-50 rounded-2xl text-gray-400 group-hover:bg-green-50 group-hover:text-green-cart transition-colors">
                                            <Truck size={24} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Order ID</p>
                                            <p className="font-bold text-gray-800">#{order._id.toString().slice(-8).toUpperCase()}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full border flex items-center gap-1.5 ${getStatusStyles(order.status)}`}>
                                            <Clock size={12}/>
                                            {order.status}
                                        </span>
                                        <span className="bg-gray-50 text-gray-500 px-4 py-2 text-xs font-bold rounded-full border border-gray-100">
                                            Payment Method: {order.paymentMethod}
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                                    {/* Products details */}
                                    <div className="space-y-4">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Purchased Items</p>
                                        {order.products.map((item, idx) => (
                                            <div key={idx} className="flex gap-4 items-center">
                                                <div className="w-10 h-10 rounded-xl bg-gray-50 overflow-hidden shrink-0 border border-gray-100">
                                                    <img src={item.productId?.image} className="w-full h-full object-cover" alt={item.productId?.name} />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-gray-800">{item.productId?.name}</p>
                                                    <p className="text-[10px] text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Customer Address Details */}
                                    <div className="space-y-4">
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Delivery Destination</p>
                                        <div className="space-y-2 text-gray-600 text-xs font-medium">
                                            <div className="flex items-center gap-2">
                                                <User size={14} className="text-green-cart" />
                                                <span>{order.address?.firstName} {order.address?.lastName}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Phone size={14} className="text-green-cart" />
                                                <span>{order.address?.phone || 'No phone provided'}</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <MapPin size={14} className="text-green-cart mt-0.5 shrink-0" />
                                                <span className="leading-relaxed">
                                                    {order.address?.street}, {order.address?.city}, {order.address?.state} - {order.address?.zipcode}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions & Pricing */}
                                    <div className="flex flex-col items-end justify-between h-full gap-4 md:text-right">
                                        <div>
                                            <p className="text-xs font-semibold text-gray-400">Total COD Amount</p>
                                            <p className="text-3xl font-extrabold text-green-cart tracking-tighter">₹{order.totalAmount}</p>
                                        </div>

                                        {/* Rider Action Buttons */}
                                        <div className="w-full">
                                            {statusUpdating === order._id ? (
                                                <div className="text-center py-2 text-xs font-bold text-green-700 bg-green-50 border border-green-100 rounded-xl">
                                                    Updating delivery status...
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-2 w-full">
                                                    {order.status === 'Assigned' && (
                                                        <div className="grid grid-cols-2 gap-2 w-full">
                                                            <button
                                                                onClick={() => handleUpdateStatus(order._id, 'Delivered')}
                                                                className="flex items-center justify-center gap-1 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl text-xs font-bold shadow-md shadow-green-600/10 transition-all"
                                                            >
                                                                <CheckCircle size={14} /> Delivered
                                                            </button>
                                                            <button
                                                                onClick={() => handleUpdateStatus(order._id, 'Cancelled')}
                                                                className="flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-xl text-xs font-bold shadow-md shadow-red-600/10 transition-all"
                                                            >
                                                                <XCircle size={14} /> Cancel
                                                            </button>
                                                        </div>
                                                    )}

                                                    {['Delivered', 'Cancelled'].includes(order.status) && (
                                                        <div className={`text-center py-2 rounded-xl text-xs font-bold border ${
                                                            order.status === 'Delivered' ? 'bg-green-50 border-green-100 text-green-700' : 'bg-red-50 border-red-100 text-red-700'
                                                        }`}>
                                                            {order.status === 'Delivered' ? '✅ Order Delivered' : '❌ Run Cancelled'}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RiderDashboard;
