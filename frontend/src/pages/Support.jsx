import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { 
    HelpCircle, 
    Mail, 
    MessageSquare, 
    Phone, 
    Clock, 
    ChevronDown, 
    Send, 
    CheckCircle, 
    Search,
    Truck,
    RefreshCw,
    ShieldAlert,
    User,
    FileText,
    MapPin
} from "lucide-react";

const FAQ_DATA = [
    {
        id: "g1",
        category: "general",
        question: "What is GreenCart?",
        answer: "GreenCart is an eco-friendly organic grocery delivery platform. We partner with local organic farms and vendors to deliver the freshest products directly to your doorstep while minimizing carbon footprint and promoting sustainable packaging."
    },
    {
        id: "g2",
        category: "general",
        question: "How do I create an account?",
        answer: "Click on the 'Login' or 'User' icon in the navigation bar, choose 'Create Account' (or toggle to registration mode), fill in your name, email, password, and click Sign Up. You can register as a regular customer or sign up as a vendor to sell products."
    },
    {
        id: "g3",
        category: "general",
        question: "How do I sell products on GreenCart?",
        answer: "If you are a vendor, register your account or update your profile to include your shop name, contact details, and category. Once registered, you will have access to the Vendor Dashboard where you can upload and manage your inventory, set prices, and fulfill orders."
    },
    {
        id: "d1",
        category: "delivery",
        question: "What are your delivery hours and charges?",
        answer: "We deliver from 7:00 AM to 9:00 PM every day. For standard delivery, we charge a flat fee of ₹49. However, orders over ₹500 qualify for free standard delivery! Express delivery options are available at checkout."
    },
    {
        id: "d2",
        category: "delivery",
        question: "Can I schedule a delivery time?",
        answer: "Yes, you can schedule your delivery by selecting a preferred timeslot (morning, afternoon, or evening) during the checkout process. Our delivery partners will do their best to deliver within the chosen window."
    },
    {
        id: "d3",
        category: "delivery",
        question: "How can I track my order?",
        answer: "Once your order is confirmed, go to the 'My Orders' page. You will see a list of your orders along with their real-time fulfillment status (Pending, Shipped, Delivered, or Cancelled)."
    },
    {
        id: "r1",
        category: "refund",
        question: "What is your refund policy?",
        answer: "We offer a 24-hour freshness guarantee. If you receive produce or products that are damaged, incorrect, or of poor quality, please raise a refund request via our Contact Form within 24 hours of delivery."
    },
    {
        id: "r2",
        category: "refund",
        question: "How long does a refund take to process?",
        answer: "Once our customer care team reviews and approves your refund request, it will be processed immediately. The funds should reflect in your original payment method within 5-7 business days."
    },
    {
        id: "r3",
        category: "refund",
        question: "Can I cancel my order?",
        answer: "Orders can be cancelled before they are dispatched or shipped by the vendor. Go to 'My Orders' and click 'Cancel Order'. If the order has already been shipped, cancellation is not possible, but you can refuse delivery or request a return."
    }
];

const Support = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const activeTab = searchParams.get("tab") || "faq";
    const faqCategoryParam = searchParams.get("category") || "general";
    
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedFaq, setExpandedFaq] = useState(null);
    
    // Contact Form State
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "General Inquiry",
        message: ""
    });
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ text: "", type: "" });

    // Handle tab query change
    const handleTabChange = (tabName, categoryName = "general") => {
        setSearchParams({ tab: tabName, category: categoryName });
        setStatusMessage({ text: "", type: "" });
    };

    // Filter FAQs based on search and selected category
    const filteredFaqs = FAQ_DATA.filter((faq) => {
        const matchesCategory = searchQuery ? true : faq.category === faqCategoryParam;
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatusMessage({ text: "", type: "" });

        try {
            const response = await axios.post("http://localhost:5000/api/support/contact", formData);
            if (response.data.success) {
                setStatusMessage({ text: response.data.message, type: "success" });
                setFormData({ name: "", email: "", subject: "General Inquiry", message: "" });
            } else {
                setStatusMessage({ text: response.data.message, type: "error" });
            }
        } catch (error) {
            console.error(error);
            setStatusMessage({ text: "Something went wrong. Please try again later.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 mt-4 animate-in fade-in duration-500">
            {/* Header section */}
            <div className="text-center mb-12 space-y-3">
                <div className="inline-flex p-3 bg-green-50 rounded-full text-green-cart mb-2">
                    <HelpCircle size={40} className="animate-pulse" />
                </div>
                <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Customer Support Center</h1>
                <p className="text-gray-500 max-w-xl mx-auto">
                    We're here to help! Search our FAQs, read our delivery and refund policies, or send us a message directly.
                </p>
            </div>

            {/* Grid layout containing Side panel and Content */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                
                {/* Navigation Sidebar */}
                <div className="space-y-4">
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-2">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-2">Support Channels</p>
                        
                        <button 
                            onClick={() => handleTabChange("faq", "general")}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                                activeTab === "faq" && faqCategoryParam === "general"
                                    ? "bg-green-cart text-white shadow-lg shadow-green-cart/20"
                                    : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            <HelpCircle size={18} /> Help & FAQs
                        </button>
                        
                        <button 
                            onClick={() => handleTabChange("faq", "delivery")}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                                activeTab === "faq" && faqCategoryParam === "delivery"
                                    ? "bg-green-cart text-white shadow-lg shadow-green-cart/20"
                                    : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            <Truck size={18} /> Delivery Info
                        </button>
                        
                        <button 
                            onClick={() => handleTabChange("faq", "refund")}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                                activeTab === "faq" && faqCategoryParam === "refund"
                                    ? "bg-green-cart text-white shadow-lg shadow-green-cart/20"
                                    : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            <RefreshCw size={18} /> Refund Policy
                        </button>
                        
                        <button 
                            onClick={() => handleTabChange("contact")}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                                activeTab === "contact"
                                    ? "bg-green-cart text-white shadow-lg shadow-green-cart/20"
                                    : "text-gray-600 hover:bg-gray-50"
                            }`}
                        >
                            <Mail size={18} /> Contact Us
                        </button>
                    </div>

                    {/* Contact Quick info cards */}
                    <div className="bg-gradient-to-br from-green-50 to-green-100/50 border border-green-100 rounded-3xl p-6 shadow-sm space-y-4">
                        <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            <MessageSquare className="text-green-cart" size={18} /> Need instant help?
                        </h4>
                        <p className="text-xs text-gray-600 leading-relaxed">
                            Click the floating chat widget on the bottom-right of your screen to speak to GreenBot, our 24/7 assistant.
                        </p>
                        
                        <div className="border-t border-green-200/50 pt-4 space-y-2">
                            <div className="flex items-center gap-2.5 text-xs text-gray-600">
                                <Phone size={14} className="text-green-cart" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-gray-600">
                                <Mail size={14} className="text-green-cart" />
                                <span>support@greencart.com</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-xs text-gray-600">
                                <MapPin size={14} className="text-green-cart" />
                                <span>12, Green Farms, Delhi</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="col-span-1 md:col-span-3 space-y-6">
                    
                    {activeTab === "faq" && (
                        <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                            
                            {/* Title & Search bar */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 capitalize">
                                        {faqCategoryParam} Information
                                    </h2>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Showing answers for {faqCategoryParam} issues
                                    </p>
                                </div>
                                
                                <div className="relative max-w-xs w-full">
                                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="text" 
                                        placeholder="Search FAQs..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all"
                                    />
                                </div>
                            </div>

                            {/* Accordion Questions List */}
                            <div className="space-y-4">
                                {filteredFaqs.length === 0 ? (
                                    <div className="text-center py-12 text-gray-400">
                                        <Search size={40} className="mx-auto text-gray-200 mb-2" />
                                        No FAQs matching "{searchQuery}" were found.
                                    </div>
                                ) : (
                                    filteredFaqs.map((faq) => {
                                        const isExpanded = expandedFaq === faq.id;
                                        return (
                                            <div 
                                                key={faq.id} 
                                                className={`border rounded-2xl transition-all duration-300 ${
                                                    isExpanded ? "border-green-cart bg-green-50/10 shadow-sm" : "border-gray-100 bg-white"
                                                }`}
                                            >
                                                <button
                                                    onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                                                    className="w-full flex items-center justify-between px-6 py-4 text-left focus:outline-none"
                                                >
                                                    <span className="font-bold text-gray-800 text-sm md:text-base">
                                                        {faq.question}
                                                    </span>
                                                    <ChevronDown 
                                                        size={18} 
                                                        className={`text-gray-400 transition-transform duration-300 ${
                                                            isExpanded ? "rotate-180 text-green-cart" : ""
                                                        }`}
                                                    />
                                                </button>
                                                
                                                <div 
                                                    className={`overflow-hidden transition-all duration-300 ${
                                                        isExpanded ? "max-h-48 border-t border-gray-100" : "max-h-0"
                                                    }`}
                                                >
                                                    <p className="p-6 text-sm text-gray-600 leading-relaxed bg-white/50">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === "contact" && (
                        <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800">Submit a Support Ticket</h2>
                                <p className="text-xs text-gray-400 mt-1">
                                    Our support desk will verify your request and email you within 2-4 hours.
                                </p>
                            </div>

                            {statusMessage.text && (
                                <div className={`p-4 rounded-xl text-sm font-semibold flex items-center gap-2 ${
                                    statusMessage.type === "success" 
                                        ? "bg-green-50 text-green-700 border border-green-200" 
                                        : "bg-red-50 text-red-700 border border-red-200"
                                }`}>
                                    {statusMessage.type === "success" && <CheckCircle size={18} />}
                                    {statusMessage.text}
                                </div>
                            )}

                            <form onSubmit={handleFormSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500 uppercase">Your Name</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                            <input 
                                                required
                                                type="text" 
                                                value={formData.name}
                                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                                placeholder="John Doe"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                            <input 
                                                required
                                                type="email" 
                                                value={formData.email}
                                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                placeholder="john@example.com"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Subject Topic</label>
                                    <div className="relative">
                                        <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                        <select 
                                            value={formData.subject}
                                            onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm appearance-none bg-white"
                                        >
                                            <option value="General Inquiry">General Inquiry</option>
                                            <option value="Delivery Delay">Delivery Delay</option>
                                            <option value="Refund Request">Refund Request</option>
                                            <option value="Vendor Account issue">Vendor Account Issue</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-gray-500 uppercase">Message details</label>
                                    <textarea 
                                        required
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        placeholder="Please provide details about your request..."
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all text-sm"
                                    ></textarea>
                                </div>

                                <button 
                                    disabled={loading}
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-2 bg-green-cart hover:bg-green-cart-dark text-white py-3.5 rounded-xl font-bold shadow-lg shadow-green-cart/20 transition-all disabled:opacity-75"
                                >
                                    {loading ? "Submitting..." : <><Send size={16} /> Submit Request</>}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Support;
