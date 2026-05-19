import { useContext } from "react";
import { Link } from "react-router-dom";
import { categories } from "../assets/data";
import { ProductCard } from "../components/ProductCard";
import { ShopContext } from "../context/ShopContext";

const Home = () => {
    const { products } = useContext(ShopContext);
    const bestSellers = products.slice(0, 10);

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Hero Section */}
            <div className="bg-green-50 rounded-3xl p-8 md:p-12 flex flex-col-reverse md:flex-row items-center justify-between mb-16">
                <div className="md:w-1/2 mt-8 md:mt-0">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                        Freshness <br /> <span className="text-green-cart">You Can Trust</span>
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 max-w-lg">
                        Get the freshest organic vegetables, fruits, and daily essentials delivered directly to your doorstep with fast shipping.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link to="/products" className="bg-green-cart text-white px-8 py-3 rounded-full font-bold hover:bg-green-cart-dark transition-colors shadow-lg">
                            Shop Now
                        </Link>
                        {/* <Link to="/seller" className="bg-white text-green-cart border-2 border-green-cart px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-colors shadow-lg">
                            Seller Dashboard
                        </Link> */}
                    </div>
                </div>
                <div className="md:w-1/2 flex justify-center">
                    <img
                        src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
                        alt="Fresh Groceries"
                        className="rounded-3xl shadow-xl max-h-[400px] object-cover"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="mb-16">
                <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Shop by Category</h2>
                <div className="flex flex-wrap justify-center gap-6">
                    {categories.map((cat, idx) => (
                        <Link key={idx} to={`/products/${cat.name.toLowerCase()}`} className="flex flex-col items-center gap-3 group">
                            <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-3xl group-hover:border-green-cart group-hover:shadow-md transition-all">
                                {cat.icon}
                            </div>
                            <span className="font-medium text-gray-700 group-hover:text-green-cart">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Best Sellers */}
            <div className="mb-16">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Best Sellers</h2>
                    <Link to="/products" className="text-green-cart font-medium hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {bestSellers.map(product => (
                        <ProductCard key={product._id || product.id} product={product} />
                    ))}
                </div>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16 bg-white p-8 rounded-2xl border border-gray-100">
                <div className="text-center">
                    <div className="w-12 h-12 bg-green-50 text-green-cart rounded-full flex items-center justify-center mx-auto mb-4 text-xl">🚀</div>
                    <h3 className="font-bold mb-2">Fastest Delivery</h3>
                    <p className="text-sm text-gray-500">Delivery in 24 hours.</p>
                </div>
                <div className="text-center">
                    <div className="w-12 h-12 bg-green-50 text-green-cart rounded-full flex items-center justify-center mx-auto mb-4 text-xl">🌿</div>
                    <h3 className="font-bold mb-2">Freshness Guaranteed</h3>
                    <p className="text-sm text-gray-500">100% fresh products.</p>
                </div>
                <div className="text-center">
                    <div className="w-12 h-12 bg-green-50 text-green-cart rounded-full flex items-center justify-center mx-auto mb-4 text-xl">⭐</div>
                    <h3 className="font-bold mb-2">Top Quality Quality</h3>
                    <p className="text-sm text-gray-500">Sourced from top farms.</p>
                </div>
                <div className="text-center">
                    <div className="w-12 h-12 bg-green-50 text-green-cart rounded-full flex items-center justify-center mx-auto mb-4 text-xl">💬</div>
                    <h3 className="font-bold mb-2">24/7 Support</h3>
                    <p className="text-sm text-gray-500">Ready to help anytime.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
