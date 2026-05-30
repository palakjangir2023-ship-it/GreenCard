import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
    const { getCartCount, search, setSearch, token, setToken, userData, setUserData } = useContext(ShopContext);
    const navigate = useNavigate();

    const logout = () => {
        setToken('');
        setUserData(null);
        localStorage.removeItem('token');
        localStorage.removeItem('userData');
        navigate('/login');
    }

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            navigate(`/products?search=${search}`);
        }
    };

    return (
        <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="text-2xl font-bold text-green-cart flex items-center gap-2">
                    GreenCart
                </Link>

                {/* Links & Search */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-gray-600 hover:text-green-cart font-medium">Home</Link>
                    <Link to="/products" className="text-gray-600 hover:text-green-cart font-medium">All Products</Link>

                    <form onSubmit={handleSearch} className="relative">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-4 pr-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:border-green-cart w-64"
                        />
                        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-cart">
                            <Search size={20} />
                        </button>
                    </form>
                </div>

                {/* Right Icons */}
                <div className="flex items-center gap-4">
                    <Link to="/cart" className="relative text-gray-700 hover:text-green-cart">
                        <ShoppingCart size={24} />
                        {getCartCount() > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                {getCartCount()}
                            </span>
                        )}
                    </Link>

                    {token ? (
                        <div className="group relative">
                            <button className="flex items-center gap-2 px-4 py-2 bg-green-cart text-white rounded-full font-medium hover:bg-green-cart-dark transition">
                                <User size={18} />
                                <span className="hidden sm:inline">User</span>
                            </button>
                            <div className="hidden group-hover:block absolute right-0 pt-4">
                                <div className="bg-white border text-gray-700 rounded-xl shadow-xl p-2 w-48 overflow-hidden">
                                    {(userData?.role === 'admin' || userData?.role === 'vendor') && (
                                        <p onClick={() => navigate('/seller')} className="px-4 py-2 hover:bg-green-50 text-green-cart cursor-pointer rounded-lg transition font-medium">Seller Dashboard</p>
                                    )}
                                    {userData?.role === 'rider' && (
                                        <p onClick={() => navigate('/rider')} className="px-4 py-2 hover:bg-green-50 text-green-cart cursor-pointer rounded-lg transition font-medium">Rider Dashboard</p>
                                    )}
                                    <p onClick={() => navigate('/orders')} className="px-4 py-2 hover:bg-gray-50 cursor-pointer rounded-lg transition">My Orders</p>
                                    <p onClick={logout} className="px-4 py-2 hover:bg-red-50 text-red-600 cursor-pointer rounded-lg transition font-medium">Logout</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="flex items-center gap-2 px-4 py-2 bg-green-cart text-white rounded-full font-medium hover:bg-green-cart-dark transition">
                            <User size={18} />
                            <span className="hidden sm:inline">Login</span>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
