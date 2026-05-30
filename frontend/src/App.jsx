import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Login from './pages/Login'
import VendorDashboard from './pages/VendorDashboard'
import MyOrders from './pages/MyOrders'
import Support from './pages/Support'
import SupportChatWidget from './components/SupportChatWidget'
import RiderDashboard from './pages/RiderDashboard'

function App() {
    return (
        <div className="flex flex-col min-h-screen font-sans overflow-x-hidden">
            <Navbar />
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:category" element={<Products />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/seller" element={<VendorDashboard />} />
                    <Route path="/orders" element={<MyOrders />} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/rider" element={<RiderDashboard />} />
                </Routes>
            </main>
            <Footer />
            <SupportChatWidget />
        </div>
    )
}

export default App
