import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { BarChart3, TrendingUp, IndianRupee, Package, ArrowUpRight } from 'lucide-react';

const SalesReport = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [salesData, setSalesData] = useState([]);
    const [stats, setStats] = useState({ totalRevenue: 0, totalOrders: 0, itemsSold: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSalesData = async () => {
            try {
                const response = await axios.get(backendUrl + '/api/vendors/orders', { headers: { token } });
                if (response.data.success) {
                    const orders = response.data.orders;
                    
                    // Process orders to get product-wise sales
                    const productMap = {};
                    let revenue = 0;
                    let soldCount = 0;

                    orders.forEach(order => {
                        if (order.status !== 'Cancelled') {
                            revenue += order.totalAmount;
                            order.products.forEach(item => {
                                soldCount += item.quantity;
                                const pid = item.productId?._id;
                                if (!productMap[pid]) {
                                    productMap[pid] = {
                                        name: item.productId?.name,
                                        image: item.productId?.image,
                                        salesCount: 0,
                                        revenue: 0
                                    };
                                }
                                productMap[pid].salesCount += item.quantity;
                                productMap[pid].revenue += item.price * item.quantity;
                            });
                        }
                    });

                    setSalesData(Object.values(productMap).sort((a, b) => b.revenue - a.revenue));
                    setStats({
                        totalRevenue: revenue,
                        totalOrders: orders.length,
                        itemsSold: soldCount
                    });
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        if (token) fetchSalesData();
    }, [token, backendUrl]);

    if (loading) return <div className="p-8 text-center text-gray-500">Generating report...</div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <BarChart3 size={24} className="text-green-cart" /> Sales Report
                </h2>
                <span className="text-xs font-semibold px-3 py-1 bg-green-50 text-green-cart rounded-full border border-green-100">
                    Live Data
                </span>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-3xl text-white shadow-lg shadow-green-200">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-white/20 rounded-xl"><IndianRupee size={20} /></div>
                        <ArrowUpRight size={20} className="text-white/60" />
                    </div>
                    <p className="text-green-50 text-sm font-medium">Total Revenue</p>
                    <h3 className="text-3xl font-bold mt-1">₹{stats.totalRevenue.toLocaleString()}</h3>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-blue-50 text-blue-500 rounded-xl"><TrendingUp size={20} /></div>
                    </div>
                    <p className="text-gray-500 text-sm font-medium">Total Orders</p>
                    <h3 className="text-3xl font-bold text-gray-800 mt-1">{stats.totalOrders}</h3>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-purple-50 text-purple-500 rounded-xl"><Package size={20} /></div>
                    </div>
                    <p className="text-gray-500 text-sm font-medium">Items Sold</p>
                    <h3 className="text-3xl font-bold text-gray-800 mt-1">{stats.itemsSold}</h3>
                </div>
            </div>

            {/* Product Performance */}
            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                <div className="p-6 border-b border-gray-50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">Product Performance</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Product</th>
                                <th className="px-6 py-4">Sales Count</th>
                                <th className="px-6 py-4">Revenue</th>
                                <th className="px-6 py-4">Market Share</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {salesData.map((product, idx) => (
                                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={product.image} className="w-10 h-10 rounded-lg object-cover border" alt="" />
                                            <span className="font-bold text-gray-700">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600 font-medium">{product.salesCount} units</td>
                                    <td className="px-6 py-4 text-gray-800 font-bold">₹{product.revenue.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <div className="w-32 bg-gray-100 h-2 rounded-full overflow-hidden">
                                            <div 
                                                className="bg-green-cart h-full transition-all duration-1000" 
                                                style={{ width: `${(product.revenue / stats.totalRevenue) * 100}%` }}
                                            ></div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SalesReport;
