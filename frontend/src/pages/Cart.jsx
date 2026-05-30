import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { Trash2, Loader2, CheckCircle, Calendar, MapPin, CreditCard, ArrowRight, ShoppingBag } from "lucide-react";
import axios from "axios";

const Cart = () => {
    const { 
        products, 
        cartItems, 
        getCartTotal, 
        addToCart, 
        removeFromCart, 
        deleteFromCart,
        getCartCount,
        token,
        backendUrl,
        clearCart
    } = useContext(ShopContext);

    const navigate = useNavigate();

    const [address, setAddress] = useState({
        fullName: "",
        email: "",
        phone: "",
        deliveryTime: "Standard Delivery (2-4 hours)",
        street: "",
        city: "",
        state: "",
        zip: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [placedOrderDetails, setPlacedOrderDetails] = useState(null);

    const cartProductIds = Object.keys(cartItems).filter(id => cartItems[id] > 0);

    const subtotal = getCartTotal();
    const tax = subtotal * 0.02; // 2% tax
    const total = subtotal + tax;

    const handleCheckout = async () => {
        setError("");
        
        if (!token) {
            setError("Please sign in to complete your purchase.");
            setTimeout(() => {
                navigate("/login");
            }, 1800);
            return;
        }

        if (!address.fullName.trim() || !address.email.trim() || !address.phone.trim() || !address.street.trim() || !address.city.trim() || !address.state.trim() || !address.zip.trim()) {
            setError("Please fill out all contact, address, and delivery details.");
            return;
        }

        setLoading(true);

        try {
            const orderProducts = cartProductIds.map(id => {
                const product = products.find(p => (p._id || p.id).toString() === id.toString());
                return {
                    productId: product._id || product.id,
                    quantity: cartItems[id],
                    price: product.price,
                    vendorId: product.vendorId
                };
            });

            const response = await axios.post(backendUrl + '/api/orders/place', {
                products: orderProducts,
                totalAmount: Number(total.toFixed(2)),
                address: address
            }, {
                headers: { token }
            });

            if (response.data.success) {
                setPlacedOrderDetails({
                    total: total,
                    address: { ...address },
                    date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
                });
                clearCart();
                setOrderSuccess(true);
            } else {
                setError(response.data.message || "Failed to place order.");
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "An error occurred while placing your order.");
        } finally {
            setLoading(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="container mx-auto px-4 py-16 max-w-2xl relative">
                {/* Decorative background glow */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-green-cart/10 blur-3xl pointer-events-none"></div>

                <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12 text-center relative z-10 overflow-hidden">
                    {/* Animated Checkmark Bubble */}
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-50 text-green-cart mb-6 border border-green-100 relative">
                        <div className="absolute inset-0 rounded-full bg-green-200 opacity-20 animate-ping"></div>
                        <CheckCircle size={56} className="relative z-10 animate-bounce" />
                    </div>

                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2 font-sans tracking-tight">Order Placed Successfully!</h1>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">
                        Your transaction was completed, and your organic goods are on their way!
                    </p>

                    {/* Order Details Receipt Card */}
                    <div className="bg-gray-50 rounded-2xl p-6 text-left border border-gray-150 mb-8 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                            <span className="text-xs font-bold text-gray-450 uppercase tracking-wider">Customer</span>
                            <span className="font-semibold text-gray-700">{placedOrderDetails?.address?.fullName}</span>
                        </div>
                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                            <span className="text-xs font-bold text-gray-450 uppercase tracking-wider">Contact Details</span>
                            <span className="font-semibold text-gray-700 text-sm">{placedOrderDetails?.address?.phone} | {placedOrderDetails?.address?.email}</span>
                        </div>
                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                            <span className="text-xs font-bold text-gray-450 uppercase tracking-wider">Delivery Time</span>
                            <span className="font-semibold text-gray-700">{placedOrderDetails?.address?.deliveryTime}</span>
                        </div>
                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                            <span className="text-xs font-bold text-gray-450 uppercase tracking-wider">Date</span>
                            <span className="font-semibold text-gray-700 flex items-center gap-1.5"><Calendar size={14} /> {placedOrderDetails?.date}</span>
                        </div>
                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                            <span className="text-xs font-bold text-gray-450 uppercase tracking-wider">Payment Mode</span>
                            <span className="font-semibold text-gray-700 flex items-center gap-1.5"><CreditCard size={14} /> Cash on Delivery (COD)</span>
                        </div>
                        <div className="pb-3 border-b border-gray-200">
                            <span className="text-xs font-bold text-gray-450 uppercase tracking-wider block mb-1.5">Delivery Destination</span>
                            <div className="flex gap-2 text-gray-600 text-sm bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                                <MapPin className="text-green-cart shrink-0" size={18} />
                                <div>
                                    <p className="font-medium text-gray-800">{placedOrderDetails?.address?.street}</p>
                                    <p className="text-xs text-gray-500">{placedOrderDetails?.address?.city}, {placedOrderDetails?.address?.state} - {placedOrderDetails?.address?.zip}</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-1">
                            <span className="text-base font-bold text-gray-800">Total Paid</span>
                            <span className="text-xl font-black text-green-cart">₹{placedOrderDetails?.total?.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/orders" className="bg-green-cart text-white font-bold px-8 py-3.5 rounded-2xl hover:bg-green-cart-dark transition-all shadow-lg hover:shadow-green-cart/20 transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                            Track My Orders <ArrowRight size={18} />
                        </Link>
                        <Link to="/products" className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-8 py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2">
                            <ShoppingBag size={18} /> Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    if (cartProductIds.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center flex flex-col items-center justify-center">
                <div className="w-40 h-40 bg-green-50 rounded-full flex items-center justify-center text-green-cart mb-6 border border-green-100">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Go ahead and explore our top products!</p>
                <Link to="/products" className="bg-green-cart text-white px-8 py-3 rounded-full font-bold hover:bg-green-cart-dark shadow-lg">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="lg:w-2/3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 p-4 text-gray-500 text-sm font-medium border-b bg-gray-50 hidden md:grid">
                        <div className="col-span-6">Product</div>
                        <div className="col-span-2 text-center">Price</div>
                        <div className="col-span-3 text-center">Quantity</div>
                        <div className="col-span-1 text-right">Delete</div>
                    </div>

                    <div className="divide-y p-4 md:p-0">
                        {cartProductIds.map(id => {
                            const product = products.find(p => (p._id || p.id).toString() === id.toString());
                            if (!product) return null; // Skip if product not found in current list
                            
                            const productId = product._id || product.id;
                            const count = cartItems[id];
                            
                            return (
                                <div key={id} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:p-4 items-center py-4">
                                    <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                                        <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-lg border bg-gray-50" />
                                        <div>
                                            <h3 className="font-medium text-gray-800">{product.name}</h3>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-sm text-gray-500">{product.category}</span>
                                                {product.netQuantity && (
                                                    <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">{product.netQuantity}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-span-1 md:col-span-2 text-center font-bold text-gray-700">
                                        ₹{product.price}
                                    </div>

                                    <div className="col-span-1 md:col-span-3 flex justify-center">
                                        <div className="flex items-center gap-4 bg-gray-50 border rounded-full px-4 py-1.5">
                                            <button onClick={() => removeFromCart(productId)} className="w-6 h-6 rounded-full bg-white text-gray-500 shadow flex items-center justify-center font-bold hover:text-green-cart">-</button>
                                            <span className="font-medium w-4 text-center">{count}</span>
                                            <button onClick={() => addToCart(productId)} className="w-6 h-6 rounded-full bg-white text-gray-500 shadow flex items-center justify-center font-bold hover:text-green-cart">+</button>
                                        </div>
                                    </div>

                                    <div className="col-span-1 md:col-span-1 flex justify-end md:justify-center">
                                        <button onClick={() => deleteFromCart(productId)} className="text-red-400 hover:text-red-600 bg-red-50 p-2 rounded-full transition-colors">
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="lg:w-1/3">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

                        {error && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"></span>
                                <span className="font-medium">{error}</span>
                            </div>
                        )}

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="font-medium text-green-cart">Free</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (2%)</span>
                                <span className="font-medium">₹{tax.toFixed(2)}</span>
                            </div>
                            <div className="border-t pt-4 flex justify-between text-gray-800 text-lg font-bold">
                                <span>Total</span>
                                <span className="text-green-cart">₹{total.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="mb-6 space-y-3">
                            <label className="block text-sm font-bold text-gray-700">Contact Information</label>
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={address.fullName}
                                onChange={(e) => setAddress({...address, fullName: e.target.value})}
                                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                            />
                            <div className="grid grid-cols-2 gap-2">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={address.email}
                                    onChange={(e) => setAddress({...address, email: e.target.value})}
                                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                                />
                                <input
                                    type="tel"
                                    placeholder="Contact Number"
                                    value={address.phone}
                                    onChange={(e) => setAddress({...address, phone: e.target.value})}
                                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                                />
                            </div>

                            <label className="block text-sm font-bold text-gray-700 pt-2">Delivery Address</label>
                            <input
                                type="text"
                                placeholder="Street Address"
                                value={address.street}
                                onChange={(e) => setAddress({...address, street: e.target.value})}
                                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                            />
                            <div className="grid grid-cols-2 gap-2">
                                <input
                                    type="text"
                                    placeholder="City"
                                    value={address.city}
                                    onChange={(e) => setAddress({...address, city: e.target.value})}
                                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                                />
                                <input
                                    type="text"
                                    placeholder="State"
                                    value={address.state}
                                    onChange={(e) => setAddress({...address, state: e.target.value})}
                                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Zip / Postal Code"
                                value={address.zip}
                                onChange={(e) => setAddress({...address, zip: e.target.value})}
                                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-50/50"
                            />

                            <label className="block text-sm font-bold text-gray-700 pt-2">Delivery Time Preference</label>
                            <select
                                value={address.deliveryTime}
                                onChange={(e) => setAddress({...address, deliveryTime: e.target.value})}
                                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-green-cart transition-all bg-gray-55 bg-white cursor-pointer"
                            >
                                <option value="Standard Delivery (2-4 hours)">Standard Delivery (2-4 hours)</option>
                                <option value="Express Delivery (30-60 mins)">Express Delivery (30-60 mins)</option>
                                <option value="Morning Delivery (8:00 AM - 11:00 AM)">Morning Delivery (8:00 AM - 11:00 AM)</option>
                                <option value="Evening Delivery (6:00 PM - 9:00 PM)">Evening Delivery (6:00 PM - 9:00 PM)</option>
                            </select>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={loading}
                            className="w-full bg-green-cart text-white py-3 rounded-xl font-bold hover:bg-green-cart-dark transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={18} />
                                    Placing Order...
                                </>
                            ) : (
                                "Proceed to Checkout"
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
