import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Loader2 } from "lucide-react";

const Footer = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState({ type: "", message: "" });
    const [loading, setLoading] = useState(false);

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            const response = await axios.post("http://localhost:5000/api/support/newsletter/subscribe", { email });
            if (response.data.success) {
                setStatus({ type: "success", message: response.data.message });
                setEmail("");
            } else {
                setStatus({ type: "error", message: response.data.message });
            }
        } catch (error) {
            console.error(error);
            setStatus({ type: "error", message: "Subscription failed. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer className="bg-gray-100 pt-12 pb-8 mt-12 border-t border-gray-200">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-2xl font-bold text-green-cart mb-4 font-sans">GreenCart</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        Freshness you can trust. We deliver the best organic and fresh groceries right to your doorstep.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4 text-gray-800">Quick Links</h4>
                    <ul className="space-y-2 text-gray-600 text-sm font-semibold">
                        <li><Link to="/" className="hover:text-green-cart transition-colors">Home</Link></li>
                        <li><Link to="/products" className="hover:text-green-cart transition-colors">All Products</Link></li>
                        <li><Link to="/products/vegetables" className="hover:text-green-cart transition-colors">Vegetables</Link></li>
                        <li><Link to="/products/fruits" className="hover:text-green-cart transition-colors">Fruits</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4 text-gray-800">Customer Service</h4>
                    <ul className="space-y-2 text-gray-600 text-sm font-semibold">
                        <li><Link to="/support?tab=faq&category=general" className="hover:text-green-cart transition-colors">Help & FAQs</Link></li>
                        <li><Link to="/support?tab=faq&category=delivery" className="hover:text-green-cart transition-colors">Delivery Info</Link></li>
                        <li><Link to="/support?tab=faq&category=refund" className="hover:text-green-cart transition-colors">Refund Policy</Link></li>
                        <li><Link to="/support?tab=contact" className="hover:text-green-cart transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4 text-gray-800">Stay Connected</h4>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">Subscribe to our newsletter for updates and exclusive offers.</p>
                    <form onSubmit={handleSubscribe} className="space-y-2">
                        <div className="flex">
                            <input 
                                required
                                type="email" 
                                placeholder="Your Email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="px-4 py-2 w-full border rounded-l-md focus:outline-none focus:ring-1 focus:ring-green-cart text-sm" 
                            />
                            <button 
                                disabled={loading}
                                type="submit" 
                                className="bg-green-cart text-white px-4 py-2 rounded-r-md hover:bg-green-cart-dark font-bold text-sm transition-colors flex items-center gap-1.5"
                            >
                                {loading && <Loader2 size={14} className="animate-spin" />}
                                Subscribe
                            </button>
                        </div>
                        {status.message && (
                            <p className={`text-xs font-semibold mt-1 px-1 ${
                                status.type === "success" ? "text-green-600 animate-pulse" : "text-red-500"
                            }`}>
                                {status.message}
                            </p>
                        )}
                    </form>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm font-semibold">
                &copy; {new Date().getFullYear()} GreenCart. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
