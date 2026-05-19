import React, { useState, useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { 
    LayoutDashboard, 
    PlusCircle, 
    Package, 
    ShoppingCart, 
    BarChart3, 
    Settings, 
    LogOut,
    User as UserIcon,
    Store,
    Phone,
    Grid
} from 'lucide-react';

// Sub-components
import VendorHome from '../components/vendor/VendorHome';
import AddProduct from '../components/vendor/AddProduct';
import MyProducts from '../components/vendor/MyProducts';
import VendorOrders from '../components/vendor/VendorOrders';
import SalesReport from '../components/vendor/SalesReport';
import VendorSettings from '../components/vendor/VendorSettings';

const VendorDashboard = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isVendor, setIsVendor] = useState(false);
    const [loading, setLoading] = useState(true);

    const menuItems = [
        { id: 'Dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { id: 'Add Product', icon: <PlusCircle size={20} />, label: 'Add Product' },
        { id: 'Manage Products', icon: <Package size={20} />, label: 'Manage Products' },
        { id: 'Orders', icon: <ShoppingCart size={20} />, label: 'Orders' },
        { id: 'Sales Report', icon: <BarChart3 size={20} />, label: 'Sales Report' },
        { id: 'Settings', icon: <Settings size={20} />, label: 'Settings' },
    ];

    useEffect(() => {
        const checkVendorStatus = async () => {
            // Logic to confirm user is vendor, though for now we follow simple flow
            setIsVendor(true); // Placeholder
            setLoading(false);
        };
        checkVendorStatus();
    }, [token]);

    const renderContent = () => {
        switch (activeTab) {
            case 'Dashboard': return <VendorHome />;
            case 'Add Product': return <AddProduct />;
            case 'Manage Products': return <MyProducts />;
            case 'Orders': return <VendorOrders />;
            case 'Sales Report': return <SalesReport />;
            case 'Settings': return <VendorSettings />;
            default: return <VendorHome />;
        }
    };

    if (!token) return <Navigate to="/login" />;
    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r hidden md:flex flex-col sticky top-0 h-screen">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-green-cart flex items-center gap-2">
                        <Store size={24} /> Admin Panel
                    </h2>
                </div>
                
                <nav className="flex-grow px-4 space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                                activeTab === item.id 
                                ? 'bg-green-cart text-white shadow-lg shadow-green-cart/20' 
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t">
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all">
                        <LogOut size={20} />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-4 md:p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">{activeTab}</h1>
                        <p className="text-gray-500 text-sm">Welcome back to your site administration</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-gray-800">Admin Account</p>
                            <p className="text-xs text-gray-500">Status: Active</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-cart">
                            <UserIcon size={24} />
                        </div>
                    </div>
                </header>

                <div className="bg-white rounded-3xl shadow-sm border p-6 min-h-[70vh]">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default VendorDashboard;
