import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, Loader2 } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';

const Login = () => {
    const [currentState, setCurrentState] = useState('Login');
    const { token, setToken, setUserData, backendUrl } = useContext(ShopContext);
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [role, setRole] = useState('customer');

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError('');
        
        try {
            if (currentState === 'Login') {
                const response = await axios.post(backendUrl + '/api/users/login', { email, password });
                if (response.data.success) {
                    setToken(response.data.token);
                    setUserData(response.data.user);
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('userData', JSON.stringify(response.data.user));
                    navigate('/');
                } else {
                    setError(response.data.message);
                }
            } else {
                const response = await axios.post(backendUrl + '/api/users/register', { name, email, password, role });
                if (response.data.success) {
                    setToken(response.data.token);
                    setUserData(response.data.user);
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('userData', JSON.stringify(response.data.user));
                    navigate('/');
                } else {
                    setError(response.data.message);
                }
            }
        } catch (error) {
            console.error(error);
            setError(error.response?.data?.message || "An error occurred. Please check your backend connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            navigate('/');
        }
    }, [token, navigate]);

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gray-50">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-green-cart/20 blur-[100px] animate-pulse"></div>
                <div className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] rounded-full bg-green-cart-dark/10 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="max-w-md w-full z-10">
                {/* Form Card */}
                <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 sm:p-10 border border-white/50 relative overflow-hidden transform transition-all hover:scale-[1.01] duration-300">
                    
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 text-green-cart mb-4 shadow-inner">
                            {currentState === 'Login' ? <Lock size={32} strokeWidth={1.5} /> : <UserIcon size={32} strokeWidth={1.5} />}
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2 font-sans tracking-tight">
                            {currentState === 'Login' ? 'Welcome Back' : 'Create Account'}
                        </h2>
                        <p className="text-gray-500 text-sm">
                            {currentState === 'Login' 
                                ? 'Enter your credentials to access your account' 
                                : 'Join us to get started with your journey'}
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl flex items-center gap-2 animate-shake">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={onSubmitHandler} className="space-y-6">
                        {currentState === 'Sign Up' && (
                            <>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-cart transition-colors">
                                        <UserIcon size={20} />
                                    </div>
                                    <input 
                                        onChange={(e) => setName(e.target.value)}
                                        value={name}
                                        type="text" 
                                        placeholder="Full Name" 
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-cart/50 focus:border-green-cart transition-all duration-300 text-sm"
                                        required 
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">Account Role</label>
                                    <select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}
                                        className="w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-cart/50 focus:border-green-cart transition-all duration-300 text-sm font-semibold"
                                    >
                                        <option value="customer">🛒 Customer</option>
                                        <option value="vendor">🏪 Vendor / Seller</option>
                                        <option value="rider">🛵 Delivery Rider</option>
                                    </select>
                                </div>
                            </>
                        )}

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-cart transition-colors">
                                <Mail size={20} />
                            </div>
                            <input 
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                type="email" 
                                placeholder="Email Address" 
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-cart/50 focus:border-green-cart transition-all duration-300"
                                required 
                            />
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-green-cart transition-colors">
                                <Lock size={20} />
                            </div>
                            <input 
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                type="password" 
                                placeholder="Password" 
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-cart/50 focus:border-green-cart transition-all duration-300"
                                required 
                            />
                        </div>

                        {currentState === 'Login' && (
                            <div className="flex items-center justify-end text-sm">
                                <Link to="/forgot-password" className="text-green-cart hover:text-green-cart-dark font-medium transition-colors cursor-pointer">
                                    Forgot your password?
                                </Link>
                            </div>
                        )}

                        <button 
                            disabled={loading}
                            type="submit" 
                            className="w-full py-3.5 px-4 bg-green-cart hover:bg-green-cart-dark text-white rounded-xl font-semibold shadow-[0_8px_20px_rgb(82,193,141,0.3)] hover:shadow-[0_8px_25px_rgb(66,157,115,0.4)] transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>
                                    {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>

                        {/* Toggle State */}
                        <div className="mt-8 text-center text-sm text-gray-600">
                            {currentState === 'Login' ? (
                                <p>
                                    Don't have an account?{' '}
                                    <span 
                                        onClick={() => setCurrentState('Sign Up')}
                                        className="font-semibold text-green-cart hover:text-green-cart-dark cursor-pointer transition-colors"
                                    >
                                        Create one now
                                    </span>
                                </p>
                            ) : (
                                <p>
                                    Already have an account?{' '}
                                    <span 
                                        onClick={() => setCurrentState('Login')}
                                        className="font-semibold text-green-cart hover:text-green-cart-dark cursor-pointer transition-colors"
                                    >
                                        Sign in here
                                    </span>
                                </p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
