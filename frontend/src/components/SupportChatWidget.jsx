import React, { useState, useEffect, useRef, useContext } from "react";
import { MessageSquare, X, Send, User, Bot, HelpCircle, Loader2 } from "lucide-react";
import { ShopContext } from "../context/ShopContext";

const QUICK_REPLIES = [
    { text: "📦 Track my last order", action: "track_order" },
    { text: "🔄 Return/Refund Policy", action: "refund_policy" },
    { text: "🤝 Vendor Registration", action: "vendor_info" },
    { text: "👤 Talk to an agent", action: "talk_agent" }
];

const BOT_RESPONSES = {
    welcome: (name) => `Hello ${name ? name : "there"}! 👋 I'm GreenBot, your virtual assistant. How can I help you today? You can select a quick action below or type your question.`,
    track_order: (userData) => {
        if (!userData || !userData.name) {
            return "To track your order, please log in first so I can retrieve your details. Click the 'Login' button at the top of the page!";
        }
        return `Hello ${userData.name}! I checked your account. You are registered as an **${userData.role || "user"}**. If you have placed an order recently, you can view its delivery status on the "My Orders" page. Let me know if you need anything else!`;
    },
    refund_policy: "Our policy allows refunds for items that are damaged, incorrect, or of poor quality. Please report your request within 24 hours of delivery. Once approved, the refund will process in 5-7 business days.",
    vendor_info: "Want to sell fresh produce or organic items? Simply sign up for an account, go to your profile settings, and enter your shop details. You will then gain access to our Vendor Dashboard to list products!",
    talk_agent: "All our human agents are currently assisting other customers. You can submit a formal support request by clicking 'Submit a Support Ticket' on our Help & FAQs page, and a representative will email you within 2-4 hours.",
    default: "Thank you for the message! I'm a helper bot. For specific queries, please select one of the quick options below, or navigate to our Help & FAQs page."
};

const SupportChatWidget = () => {
    const { token } = useContext(ShopContext);
    
    // Attempt to get user role/profile from localStorage or local context if available
    const [userData, setUserData] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    
    const messagesEndRef = useRef(null);

    // Fetch user details when token changes to personalise replies
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUserData(JSON.parse(storedUser));
            } catch (e) {}
        }
    }, [token]);

    // Initial welcome message
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                {
                    sender: "bot",
                    text: BOT_RESPONSES.welcome(userData?.name),
                    timestamp: new Date()
                }
            ]);
        }
    }, [isOpen, userData]);

    // Scroll to bottom whenever messages list updates
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSend = (text, action = null) => {
        if (!text.trim()) return;

        // 1. Add User Message
        const userMsg = {
            sender: "user",
            text,
            timestamp: new Date()
        };
        setMessages((prev) => [...prev, userMsg]);
        setInputText("");

        // 2. Trigger Bot Reply
        setIsTyping(true);
        setTimeout(() => {
            let replyText = BOT_RESPONSES.default;
            if (action && BOT_RESPONSES[action]) {
                if (action === "track_order") {
                    replyText = BOT_RESPONSES.track_order(userData);
                } else {
                    replyText = BOT_RESPONSES[action];
                }
            } else {
                // Check if user text matches keywords
                const lowerText = text.toLowerCase();
                if (lowerText.includes("track") || lowerText.includes("order")) {
                    replyText = BOT_RESPONSES.track_order(userData);
                } else if (lowerText.includes("refund") || lowerText.includes("return")) {
                    replyText = BOT_RESPONSES.refund_policy;
                } else if (lowerText.includes("vendor") || lowerText.includes("sell")) {
                    replyText = BOT_RESPONSES.vendor_info;
                } else if (lowerText.includes("agent") || lowerText.includes("human")) {
                    replyText = BOT_RESPONSES.talk_agent;
                }
            }

            const botMsg = {
                sender: "bot",
                text: replyText,
                timestamp: new Date()
            };
            setMessages((prev) => [...prev, botMsg]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            {/* Toggle Button */}
            {!isOpen ? (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-green-cart hover:bg-green-cart-dark text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group relative"
                >
                    <MessageSquare size={26} />
                    <span className="absolute right-16 bg-gray-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                        Chat with GreenBot
                    </span>
                </button>
            ) : (
                /* Chat Window Container */
                <div className="bg-white w-[350px] md:w-[380px] h-[500px] border border-gray-100 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-6 duration-300">
                    
                    {/* Header */}
                    <div className="bg-green-cart text-white p-4 flex items-center justify-between shadow-md">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                <Bot size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">GreenBot Assistant</h3>
                                <p className="text-[10px] text-green-100">Always online</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsOpen(false)}
                            className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Chat Messages Log */}
                    <div className="flex-grow p-4 overflow-y-auto bg-gray-50/50 space-y-4">
                        {messages.map((msg, index) => {
                            const isBot = msg.sender === "bot";
                            return (
                                <div key={index} className={`flex gap-2.5 ${isBot ? "justify-start" : "justify-end"}`}>
                                    {isBot && (
                                        <div className="w-8 h-8 rounded-full bg-green-50 text-green-cart flex items-center justify-center shrink-0 border border-green-100">
                                            <Bot size={14} />
                                        </div>
                                    )}
                                    <div className={`p-3 rounded-2xl max-w-[75%] text-xs leading-relaxed ${
                                        isBot 
                                            ? "bg-white text-gray-700 border border-gray-100 rounded-tl-none shadow-sm" 
                                            : "bg-green-cart text-white rounded-tr-none shadow-sm shadow-green-cart/10"
                                    }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            );
                        })}
                        
                        {isTyping && (
                            <div className="flex gap-2.5 justify-start">
                                <div className="w-8 h-8 rounded-full bg-green-50 text-green-cart flex items-center justify-center shrink-0 border border-green-100">
                                    <Bot size={14} />
                                </div>
                                <div className="bg-white border border-gray-100 text-gray-400 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
                                    <Loader2 size={14} className="animate-spin text-green-cart" />
                                    <span className="text-[10px]">GreenBot is typing...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Quick Replies Chips */}
                    <div className="px-4 py-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
                        {QUICK_REPLIES.map((qr, index) => (
                            <button
                                key={index}
                                onClick={() => handleSend(qr.text, qr.action)}
                                className="bg-gray-50 hover:bg-green-50 hover:text-green-700 hover:border-green-200 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-xs font-bold transition-all"
                            >
                                {qr.text}
                            </button>
                        ))}
                    </div>

                    {/* Chat Text Input Form */}
                    <form 
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleSend(inputText);
                        }}
                        className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center"
                    >
                        <input
                            type="text"
                            placeholder="Ask a question..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            className="flex-grow px-4 py-2.5 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-green-cart/20 focus:border-green-cart outline-none transition-all"
                        />
                        <button
                            type="submit"
                            className="bg-green-cart hover:bg-green-cart-dark text-white p-2.5 rounded-xl transition-all shadow-md shadow-green-cart/10"
                        >
                            <Send size={14} />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default SupportChatWidget;
