import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { ShoppingCart, Package, TrendingUp, DollarSign } from 'lucide-react';

const VendorHome = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [stats, setStats] = useState({ totalSales: 0, totalRevenue: 0, productsCount: 0, ordersCount: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [salesRes, productsRes, ordersRes] = await Promise.all([
                    axios.get(backendUrl + '/api/vendors/sales', { headers: { token } }),
                    axios.get(backendUrl + '/api/vendors/products', { headers: { token } }),
                    axios.get(backendUrl + '/api/vendors/orders', { headers: { token } })
                ]);

                setStats({
                    totalSales: salesRes.data.totalSales || 0,
                    totalRevenue: salesRes.data.totalRevenue || 0,
                    productsCount: productsRes.data.products?.length || 0,
                    ordersCount: ordersRes.data.orders?.length || 0
                });
            } catch (error) {
                console.log(error);
            }
        };
        if (token) fetchStats();
    }, [token, backendUrl]);

    const cards = [
        { label: 'Total Sales', value: stats.totalSales, icon: <TrendingUp className="text-green-cart" />, bg: 'bg-green-50' },
        { label: 'Total Revenue', value: `₹${stats.totalRevenue}`, icon: <DollarSign className="text-blue-500" />, bg: 'bg-blue-50' },
        { label: 'Products', value: stats.productsCount, icon: <Package className="text-purple-500" />, bg: 'bg-purple-50' },
        { label: 'Orders', value: stats.ordersCount, icon: <ShoppingCart className="text-orange-500" />, bg: 'bg-orange-50' },
    ];

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, idx) => (
                    <div key={idx} className={`p-6 rounded-3xl ${card.bg} border border-transparent hover:border-white/50 transition-all duration-300 shadow-sm grow-0`}>
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white rounded-2xl shadow-sm text-lg">
                                {card.icon}
                            </div>
                        </div>
                        <h3 className="text-gray-500 text-sm font-medium">{card.label}</h3>
                        <p className="text-3xl font-bold text-gray-800 mt-1">{card.value}</p>
                    </div>
                ))}
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-dashed border-gray-200 text-center">
                <h4 className="text-lg font-semibold text-gray-700 mb-2">Notice</h4>
                <p className="text-gray-500 max-w-sm mx-auto">Remember to keep your products up to date and fulfill pending orders promptly to boost your store rating!</p>
            </div>
        </div>
    );
};

export default VendorHome;
