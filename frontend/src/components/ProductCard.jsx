import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
const ProductCard = ({ product }) => {
    const { cartItems, addToCart, removeFromCart } = useContext(ShopContext);
    const productId = product._id || product.id;
    const count = cartItems[productId] || 0;

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-4 border border-gray-100 flex flex-col h-full">
            <Link to={`/product/${productId}`} className="block relative aspect-square overflow-hidden rounded-lg mb-4 group">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </Link>
            <div className="flex-grow">
                <h3 className="font-medium text-lg text-gray-800 line-clamp-2 mb-1">
                    <Link to={`/product/${productId}`}>{product.name}</Link>
                </h3>
                {product.netQuantity && (
                    <span className="inline-block text-xs font-semibold text-gray-500 bg-gray-100 rounded px-2 py-0.5 mb-2">{product.netQuantity}</span>
                )}
                <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-sm ${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}>★</span>
                    ))}
                </div>
            </div>
            <div className="flex items-center justify-between mt-4">
                <div>
                    <span className="font-bold text-lg text-green-cart">₹{product.price}</span>
                    {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through ml-2">₹{product.oldPrice}</span>
                    )}
                </div>
                {count > 0 ? (
                    <div className="flex items-center gap-3 bg-green-50 rounded-full px-2 py-1">
                        <button onClick={() => removeFromCart(productId)} className="w-6 h-6 rounded-full bg-white text-green-cart shadow flex items-center justify-center font-bold hover:bg-green-100">-</button>
                        <span className="font-medium">{count}</span>
                        <button onClick={() => addToCart(productId)} className="w-6 h-6 rounded-full bg-green-cart text-white shadow flex items-center justify-center font-bold hover:bg-green-cart-dark">+</button>
                    </div>
                ) : (
                    <button
                        onClick={() => addToCart(productId)}
                        className="px-4 py-1.5 border border-green-cart text-green-cart font-medium rounded-full hover:bg-green-cart hover:text-white transition-colors"
                    >
                        Add
                    </button>
                )}
            </div>
        </div>
    );
};

export { ProductCard };
