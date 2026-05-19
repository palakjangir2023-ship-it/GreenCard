import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-100 pt-12 pb-8 mt-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-2xl font-bold text-green-cart mb-4">GreenCart</h3>
                    <p className="text-gray-600 mb-4">
                        Freshness you can trust. We deliver the best organic and fresh groceries right to your doorstep.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-600">
                        <li><Link to="/" className="hover:text-green-cart">Home</Link></li>
                        <li><Link to="/products" className="hover:text-green-cart">All Products</Link></li>
                        <li><Link to="/products/vegetables" className="hover:text-green-cart">Vegetables</Link></li>
                        <li><Link to="/products/fruits" className="hover:text-green-cart">Fruits</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4">Customer Service</h4>
                    <ul className="space-y-2 text-gray-600">
                        <li><Link to="#" className="hover:text-green-cart">Help & FAQs</Link></li>
                        <li><Link to="#" className="hover:text-green-cart">Delivery Info</Link></li>
                        <li><Link to="#" className="hover:text-green-cart">Refund Policy</Link></li>
                        <li><Link to="#" className="hover:text-green-cart">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4">Stay Connected</h4>
                    <p className="text-gray-600 mb-4">Subscribe to our newsletter for updates and exclusive offers.</p>
                    <div className="flex">
                        <input type="email" placeholder="Your Email" className="px-4 py-2 w-full border rounded-l-md focus:outline-none" />
                        <button className="bg-green-cart text-white px-4 py-2 rounded-r-md hover:bg-green-cart-dark">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-8 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} GreenCart. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
