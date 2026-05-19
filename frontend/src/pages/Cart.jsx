import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { Trash2 } from "lucide-react";

const Cart = () => {
    const { products, cartItems, getCartTotal, addToCart, removeFromCart, deleteFromCart } = useContext(ShopContext);

    const cartProductIds = Object.keys(cartItems).filter(id => cartItems[id] > 0);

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

    const subtotal = getCartTotal();
    const tax = subtotal * 0.02; // 2% tax
    const total = subtotal + tax;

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
                                            <p className="text-sm text-gray-500">{product.category}</p>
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

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address</label>
                            <textarea
                                className="w-full border rounded-lg p-3 text-sm focus:outline-none focus:border-green-cart"
                                rows="2"
                                placeholder="Enter your address..."
                            ></textarea>
                        </div>

                        <button className="w-full bg-green-cart text-white py-3 rounded-xl font-bold hover:bg-green-cart-dark transition-colors shadow-lg">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
