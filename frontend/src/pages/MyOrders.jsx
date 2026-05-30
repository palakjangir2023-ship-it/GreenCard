import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { Package, Truck, CheckCircle, Clock, ShoppingBag, ArrowRight, XCircle, MapPin, Phone, User, Calendar, CreditCard, X, Navigation } from 'lucide-react';

const MyOrders = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Review Modal States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState('');
    const [submitError, setSubmitError] = useState('');

    // Track Order & View Details Modal States
    const [trackingOrder, setTrackingOrder] = useState(null);
    const [detailsOrder, setDetailsOrder] = useState(null);

    const openReviewModal = (product) => {
        setSelectedProduct(product);
        setRating(0);
        setComment('');
        setSubmitSuccess('');
        setSubmitError('');
        setIsModalOpen(true);
    };

    const closeReviewModal = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            setSubmitError("Please select a star rating");
            return;
        }

        setSubmitting(true);
        setSubmitError('');
        setSubmitSuccess('');

        try {
            const response = await axios.post(
                backendUrl + '/api/products/review/add',
                {
                    productId: selectedProduct._id,
                    rating,
                    comment
                },
                {
                    headers: { token }
                }
            );

            if (response.data.success) {
                setSubmitSuccess("Thank you! Your review was submitted successfully.");
                setTimeout(() => {
                    closeReviewModal();
                }, 2000);
            } else {
                setSubmitError(response.data.message || "Failed to submit review.");
            }
        } catch (error) {
            console.log(error);
            setSubmitError(error.response?.data?.message || "An error occurred while submitting.");
        } finally {
            setSubmitting(false);
        }
    };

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
            case 'Confirmed': return <CheckCircle className="text-purple-500" size={20} />;
            case 'Assigned': return <Truck className="text-blue-500" size={20} />;
            case 'Cancelled': return <XCircle className="text-red-500" size={20} />;
            case 'Pending': return <Clock className="text-orange-500" size={20} />;
            default: return <Clock className="text-gray-500" size={20} />;
        }
    };

    // Track Order timeline helpers
    const trackSteps = ['Pending', 'Confirmed', 'Assigned', 'Delivered'];
    const trackCancelled = trackingOrder?.status === 'Cancelled';
    const trackCurrentIdx = trackCancelled ? -1 : trackSteps.indexOf(trackingOrder?.status ?? '');
    const trackStepMeta = [
        { label: 'Order Placed',  sub: 'Your order has been received',        icon: <Clock size={18} /> },
        { label: 'Confirmed',     sub: 'Seller has confirmed your order',      icon: <CheckCircle size={18} /> },
        { label: 'Rider Assigned',sub: 'A delivery partner has been assigned', icon: <Truck size={18} /> },
        { label: 'Delivered',     sub: 'Package delivered successfully',        icon: <CheckCircle size={18} /> },
    ];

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
                                            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
                                                <button className="text-green-cart font-bold text-sm hover:underline flex items-center gap-1">
                                                    Buy Again <ArrowRight size={14} />
                                                </button>
                                                {item.productId && (
                                                    <button 
                                                        onClick={() => openReviewModal(item.productId)}
                                                        className="text-orange-500 hover:text-orange-655 font-bold text-sm flex items-center gap-1 transition-all"
                                                    >
                                                        Review Product
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Order Footer */}
                            <div className="px-6 py-4 bg-gray-50/50 border-t flex justify-end gap-3">
                                <button
                                    onClick={() => setTrackingOrder(order)}
                                    className="px-5 py-2 text-sm font-bold text-gray-600 hover:bg-white rounded-xl border border-transparent hover:border-gray-200 transition-all flex items-center gap-2"
                                >
                                    <Navigation size={14} /> Track Order
                                </button>
                                <button
                                    onClick={() => setDetailsOrder(order)}
                                    className="px-5 py-2 text-sm font-bold text-green-cart bg-green-50 hover:bg-green-100 rounded-xl transition-all"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Review Modal */}
            {isModalOpen && selectedProduct && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl relative border border-gray-150 animate-in fade-in zoom-in-95 duration-200">
                        {/* Close button */}
                        <button 
                            onClick={closeReviewModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-2 rounded-full transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <span className="text-orange-500">★</span> Write a Review
                        </h2>

                        <div className="flex gap-4 items-center bg-gray-50 p-3 rounded-2xl border border-gray-100 mb-6">
                            <div className="w-16 h-16 bg-white rounded-xl border flex items-center justify-center p-1 overflow-hidden shrink-0">
                                {selectedProduct.image ? (
                                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover rounded-lg" />
                                ) : (
                                    <Package className="text-gray-350" size={24} />
                                )}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">{selectedProduct.name}</h4>
                                <p className="text-xs text-gray-500">{selectedProduct.category}</p>
                            </div>
                        </div>

                        {submitError && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold rounded-xl flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></span>
                                {submitError}
                            </div>
                        )}

                        {submitSuccess && (
                            <div className="mb-4 p-3 bg-green-50 border border-green-150 text-green-700 text-xs font-bold rounded-xl flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0"></span>
                                {submitSuccess}
                            </div>
                        )}

                        <form onSubmit={handleReviewSubmit}>
                            <div className="mb-6 text-center">
                                <p className="text-sm font-semibold text-gray-500 mb-2">How would you rate this product?</p>
                                <div className="flex justify-center gap-2 text-3xl">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className={`transition-all transform hover:scale-125 focus:outline-none ${
                                                star <= (hoverRating || rating) ? 'text-yellow-500' : 'text-gray-300'
                                            }`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Your Review</label>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="Write your experience with this product... what did you like or dislike?"
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-green-cart focus:ring-2 focus:ring-green-cart/20 transition-all resize-none bg-gray-50/50"
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={closeReviewModal}
                                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-bold transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting || rating === 0}
                                    className="flex-1 bg-green-cart text-white py-3 rounded-xl font-bold hover:bg-green-cart-dark transition-colors shadow-lg disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {submitting ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ── TRACK ORDER MODAL ── */}
            {trackingOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-green-cart to-emerald-500 p-6 text-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <Navigation size={18} />
                                        <h2 className="text-xl font-bold">Track Order</h2>
                                    </div>
                                    <p className="text-green-100 text-sm">Order #{trackingOrder._id.slice(-8).toUpperCase()}</p>
                                </div>
                                <button onClick={() => setTrackingOrder(null)} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="mt-4 bg-white/20 rounded-2xl px-4 py-2 inline-flex items-center gap-2 text-sm font-bold">
                                {getStatusIcon(trackingOrder.status)}
                                <span>{trackingOrder.status}</span>
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className="p-6">
                            {trackCancelled ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <XCircle size={32} className="text-red-500" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 mb-1">Order Cancelled</h3>
                                    <p className="text-gray-500 text-sm">This order was cancelled and will not be delivered.</p>
                                </div>
                            ) : (
                                <div className="relative">
                                    {trackStepMeta.map((step, idx) => {
                                        const done   = idx <= trackCurrentIdx;
                                        const active = idx === trackCurrentIdx;
                                        return (
                                            <div key={idx} className="flex gap-4 relative">
                                                {idx < trackStepMeta.length - 1 && (
                                                    <div className={`absolute left-[19px] top-10 w-0.5 h-12 ${done ? 'bg-green-cart' : 'bg-gray-200'}`} />
                                                )}
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 transition-all ${
                                                    done ? 'bg-green-cart text-white shadow-lg shadow-green-cart/30' : 'bg-gray-100 text-gray-400'
                                                } ${active ? 'ring-4 ring-green-cart/20 scale-110' : ''}`}>
                                                    {step.icon}
                                                </div>
                                                <div className="pb-10">
                                                    <p className={`font-bold text-sm ${done ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</p>
                                                    <p className={`text-xs mt-0.5 ${done ? 'text-gray-500' : 'text-gray-300'}`}>{step.sub}</p>
                                                    {active && (
                                                        <span className="inline-block mt-1.5 text-[10px] font-black uppercase tracking-wider text-green-cart bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                                                            Current Status
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                            <div className="mt-2 pt-4 border-t border-gray-100 flex justify-between text-xs text-gray-400">
                                <span>Ordered: {new Date(trackingOrder.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                <span>₹{trackingOrder.totalAmount} • {trackingOrder.paymentMethod}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── VIEW DETAILS MODAL ── */}
            {detailsOrder && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative my-4">
                        {/* Header */}
                        <div className="p-6 border-b flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Order Details</h2>
                                <p className="text-sm text-gray-400 mt-0.5">#{detailsOrder._id.slice(-8).toUpperCase()}</p>
                            </div>
                            <button onClick={() => setDetailsOrder(null)} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">

                            {/* Status */}
                            <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3">
                                {getStatusIcon(detailsOrder.status)}
                                <div>
                                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Status</p>
                                    <p className="font-bold text-gray-800">{detailsOrder.status}</p>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-gray-50 rounded-2xl px-4 py-3">
                                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider flex items-center gap-1 mb-1"><Calendar size={11} /> Date</p>
                                    <p className="font-bold text-gray-800 text-sm">{new Date(detailsOrder.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                </div>
                                <div className="bg-gray-50 rounded-2xl px-4 py-3">
                                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider flex items-center gap-1 mb-1"><CreditCard size={11} /> Payment</p>
                                    <p className="font-bold text-gray-800 text-sm">{detailsOrder.paymentMethod || 'COD'}</p>
                                </div>
                            </div>

                            {/* Contact Info */}
                            {(detailsOrder.address?.fullName || detailsOrder.address?.phone || detailsOrder.address?.email) && (
                                <div className="border border-gray-100 rounded-2xl p-4 space-y-2">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Contact Information</p>
                                    {detailsOrder.address?.fullName && (
                                        <div className="flex items-center gap-2 text-sm text-gray-700">
                                            <User size={14} className="text-green-cart shrink-0" />
                                            <span className="font-semibold">{detailsOrder.address.fullName}</span>
                                        </div>
                                    )}
                                    {detailsOrder.address?.phone && (
                                        <div className="flex items-center gap-2 text-sm text-gray-700">
                                            <Phone size={14} className="text-green-cart shrink-0" />
                                            <span>{detailsOrder.address.phone}</span>
                                        </div>
                                    )}
                                    {detailsOrder.address?.email && (
                                        <div className="flex items-center gap-2 text-sm text-gray-700">
                                            <span className="w-3.5 h-3.5 text-green-cart shrink-0 flex items-center justify-center text-xs">✉</span>
                                            <span>{detailsOrder.address.email}</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Delivery Address */}
                            <div className="border border-gray-100 rounded-2xl p-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Delivery Address</p>
                                <div className="flex gap-2 text-sm text-gray-700">
                                    <MapPin size={15} className="text-green-cart shrink-0 mt-0.5" />
                                    <div>
                                        {detailsOrder.address?.street && <p className="font-semibold">{detailsOrder.address.street}</p>}
                                        <p className="text-gray-500">{[detailsOrder.address?.city, detailsOrder.address?.state].filter(Boolean).join(', ')}{detailsOrder.address?.zip ? ` - ${detailsOrder.address.zip}` : ''}</p>
                                        {detailsOrder.address?.deliveryTime && (
                                            <p className="text-green-cart text-xs font-bold mt-1">⏰ {detailsOrder.address.deliveryTime}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Ordered Items */}
                            <div className="border border-gray-100 rounded-2xl p-4">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Items Ordered</p>
                                <div className="divide-y divide-gray-50">
                                    {detailsOrder.products.map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                                            <div className="w-12 h-12 bg-gray-50 rounded-xl overflow-hidden border shrink-0">
                                                {item.productId?.image
                                                    ? <img src={item.productId.image} alt="" className="w-full h-full object-cover" />
                                                    : <Package className="text-gray-300 m-auto mt-3" size={20} />
                                                }
                                            </div>
                                            <div className="flex-grow">
                                                <p className="font-bold text-sm text-gray-800">{item.productId?.name || 'Product'}</p>
                                                {item.productId?.netQuantity && (
                                                    <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-bold">{item.productId.netQuantity}</span>
                                                )}
                                                <p className="text-xs text-gray-500 mt-0.5">Qty: {item.quantity}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-gray-800 text-sm">₹{item.price * item.quantity}</p>
                                                <p className="text-xs text-gray-400">₹{item.price} each</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Price Breakdown */}
                            <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Price Summary</p>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span>₹{(detailsOrder.totalAmount / 1.02).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Tax (2%)</span>
                                    <span>₹{(detailsOrder.totalAmount - detailsOrder.totalAmount / 1.02).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-cart font-bold">Free</span>
                                </div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-800">
                                    <span>Total</span>
                                    <span className="text-green-cart text-lg">₹{detailsOrder.totalAmount}</span>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t bg-gray-50/50 flex justify-end">
                            <button
                                onClick={() => setDetailsOrder(null)}
                                className="px-6 py-2.5 bg-green-cart text-white rounded-xl font-bold hover:bg-green-cart-dark transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyOrders;
