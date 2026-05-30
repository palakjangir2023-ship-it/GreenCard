import { useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { ProductCard } from "../components/ProductCard";

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, cartItems, addToCart, removeFromCart } = useContext(ShopContext);

    const product = products.find(p => (p._id || p.id).toString() === id.toString());
    const count = cartItems[id] || 0;

    if (!product) {
        return <div className="text-center py-20 text-xl text-gray-500">Product not found or loading...</div>;
    }

    const productId = product._id || product.id;

    const handleBuyNow = () => {
        if (count === 0) {
            addToCart(productId);
        }
        navigate("/cart");
    };

    const relatedProducts = products
        .filter(p => p.category === product.category && (p._id || p.id).toString() !== productId.toString())
        .slice(0, 4);

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <div className="text-sm text-gray-500 mb-8 flex gap-2">
                <Link to="/" className="hover:text-green-cart">Home</Link> /
                <Link to="/products" className="hover:text-green-cart">Products</Link> /
                <Link to={`/products/${product.category.toLowerCase()}`} className="hover:text-green-cart">{product.category}</Link> /
                <span className="text-gray-800">{product.name}</span>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-12 flex flex-col md:flex-row gap-12">
                {/* Left Image */}
                <div className="md:w-1/2 flex justify-center items-center bg-gray-50 rounded-2xl overflow-hidden aspect-square border">
                    <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-500" />
                </div>

                {/* Right Info */}
                <div className="md:w-1/2 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-green-cart font-medium">{product.category}</span>
                        {product.netQuantity && (
                            <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">{product.netQuantity}</span>
                        )}
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

                    <div className="flex items-center gap-2 mb-6">
                        <div className="flex text-yellow-500 text-lg">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className={i < product.rating ? '' : 'text-gray-300'}>★</span>
                            ))}
                        </div>
                        <span className="text-gray-500 text-sm ml-2">(124 Reviews)</span>
                    </div>

                    <div className="flex items-baseline gap-4 mb-6">
                        <span className="text-4xl font-bold text-green-cart">₹{product.price}</span>
                        {product.oldPrice && (
                            <span className="text-2xl text-gray-400 line-through">₹{product.oldPrice}</span>
                        )}
                    </div>

                    <div className="border-t border-b py-6 mb-8 text-gray-600">
                        <h3 className="font-bold text-gray-800 mb-3">About the Product</h3>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Premium quality guaranteed</li>
                            <li>Sourced directly from organic farms</li>
                            <li>Freshly packed upon order</li>
                            <li>100% money back if not satisfied</li>
                        </ul>
                    </div>

                    <div className="flex items-center gap-6">
                        {count > 0 ? (
                            <div className="flex items-center gap-6 bg-gray-100 rounded-full px-6 py-3 border">
                                <button onClick={() => removeFromCart(productId)} className="w-8 h-8 rounded-full bg-white text-green-cart shadow flex items-center justify-center font-bold text-xl hover:bg-green-100">-</button>
                                <span className="font-bold text-xl w-6 text-center">{count}</span>
                                <button onClick={() => addToCart(productId)} className="w-8 h-8 rounded-full bg-green-cart text-white shadow flex items-center justify-center font-bold text-xl hover:bg-green-cart-dark">+</button>
                            </div>
                        ) : (
                            <button
                                onClick={() => addToCart(productId)}
                                className="bg-green-cart text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-green-cart-dark transition-colors shadow-lg shadow-green-200 w-full sm:w-auto text-center"
                            >
                                Add to Cart
                            </button>
                        )}
                        <button
                            onClick={handleBuyNow}
                            className="bg-gray-800 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-900 transition-colors w-full sm:w-auto text-center shadow-lg"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-gray-800 mb-8 border-b pb-4">Related Products</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {relatedProducts.map(p => (
                            <ProductCard key={p._id || p.id} product={p} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetail;
