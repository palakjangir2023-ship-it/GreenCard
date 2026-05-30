import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import axios from 'axios';
import { Settings, Save, Store, Phone, Tag, User, Lock } from 'lucide-react';

const VendorSettings = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        shopName: '',
        contactDetails: '',
        vendorCategory: ''
    });
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    // Password change state
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
    });
    const [updatingPassword, setUpdatingPassword] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState({ text: '', type: '' });

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setPasswordMessage({ text: '', type: '' });

        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            setPasswordMessage({ text: 'New passwords do not match', type: 'error' });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setPasswordMessage({ text: 'New password must be at least 6 characters long', type: 'error' });
            return;
        }

        setUpdatingPassword(true);
        try {
            const response = await axios.post(
                backendUrl + '/api/vendors/change-password',
                {
                    currentPassword: passwordData.currentPassword,
                    newPassword: passwordData.newPassword
                },
                { headers: { token } }
            );
            if (response.data.success) {
                setPasswordMessage({ text: response.data.message, type: 'success' });
                setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
            } else {
                setPasswordMessage({ text: response.data.message, type: 'error' });
            }
        } catch (error) {
            console.log(error);
            setPasswordMessage({ text: 'Error changing password', type: 'error' });
        } finally {
            setUpdatingPassword(false);
        }
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get(backendUrl + '/api/vendors/profile', { headers: { token } });
                if (response.data.success) {
                    setProfile(response.data.user);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };
        if (token) fetchProfile();
    }, [token, backendUrl]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUpdating(true);
        setMessage({ text: '', type: '' });
        try {
            const response = await axios.post(backendUrl + '/api/vendors/update-profile', profile, { headers: { token } });
            if (response.data.success) {
                setMessage({ text: 'Profile updated successfully!', type: 'success' });
            } else {
                setMessage({ text: response.data.message, type: 'error' });
            }
        } catch (error) {
            setMessage({ text: 'Error updating profile', type: 'error' });
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading your settings...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-2">
                <Settings size={24} className="text-green-cart" />
                <h2 className="text-xl font-bold text-gray-800">Store Configuration</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50/50 p-8 rounded-3xl border border-gray-100">
                {message.text && (
                    <div className={`p-4 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                        {message.text}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Admin Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                disabled
                                type="text" 
                                value={profile.name}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email Address</label>
                        <input 
                            disabled
                            type="email" 
                            value={profile.email}
                            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-500 cursor-not-allowed"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Shop Display Name</label>
                    <div className="relative">
                        <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            required
                            type="text" 
                            value={profile.shopName || ''}
                            onChange={(e) => setProfile({...profile, shopName: e.target.value})}
                            placeholder="e.g. Green Fresh Organics"
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Contact Number</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                required
                                type="text" 
                                value={profile.contactDetails || ''}
                                onChange={(e) => setProfile({...profile, contactDetails: e.target.value})}
                                placeholder="Phone number"
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Store Category</label>
                        <div className="relative">
                            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <select 
                                value={profile.vendorCategory || ''}
                                onChange={(e) => setProfile({...profile, vendorCategory: e.target.value})}
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all appearance-none"
                            >
                                <option value="">Select Category</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Fruits">Fruits</option>
                                <option value="Dairy">Dairy</option>
                                <option value="Grains">Grains</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button 
                        disabled={updating}
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-green-cart hover:bg-green-cart-dark text-white py-4 rounded-xl font-bold shadow-lg shadow-green-cart/20 transition-all disabled:opacity-70"
                    >
                        {updating ? 'Updating...' : <><Save size={20} /> Save Changes</>}
                    </button>
                </div>
            </form>

            {/* Update Password Form */}
            <form onSubmit={handlePasswordSubmit} className="space-y-6 bg-gray-50/50 p-8 rounded-3xl border border-gray-100 mt-8">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <Lock className="text-green-cart" size={20} /> Update Password
                </h3>

                {passwordMessage.text && (
                    <div className={`p-4 rounded-xl text-sm font-semibold flex items-center gap-2 ${
                        passwordMessage.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                        {passwordMessage.text}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Current Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                required
                                type="password" 
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                                placeholder="••••••••"
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">New Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                required
                                type="password" 
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                                placeholder="••••••••"
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase ml-1">Confirm New Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                required
                                type="password" 
                                value={passwordData.confirmNewPassword}
                                onChange={(e) => setPasswordData({...passwordData, confirmNewPassword: e.target.value})}
                                placeholder="••••••••"
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm"
                            />
                        </div>
                    </div>
                </div>

                <div className="pt-4">
                    <button 
                        disabled={updatingPassword}
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-green-cart hover:bg-green-cart-dark text-white py-4 rounded-xl font-bold shadow-lg shadow-green-cart/20 transition-all disabled:opacity-70"
                    >
                        {updatingPassword ? 'Updating Password...' : <><Save size={20} /> Update Password</>}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default VendorSettings;
