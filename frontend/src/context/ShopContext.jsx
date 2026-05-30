import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ShopContext = createContext();

export const ShopContextProvider = (props) => {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [search, setSearch] = useState("");
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [userData, setUserData] = useState(JSON.parse(localStorage.getItem('userData')) || null);
    const backendUrl = "http://localhost:5000";

    const fetchProducts = async () => {
        try {
            const response = await axios.get(backendUrl + '/api/products/list');
            if (response.data.success) {
                setProducts(response.data.products);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const addToCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    };

    const removeFromCart = (itemId) => {
        setCartItems((prev) => {
            if (!prev[itemId]) return prev;
            const newCart = { ...prev };
            if (newCart[itemId] > 1) {
                newCart[itemId] -= 1;
            } else {
                delete newCart[itemId];
            }
            return newCart;
        });
    };

    const deleteFromCart = (itemId) => {
        setCartItems((prev) => {
            const newCart = { ...prev };
            delete newCart[itemId];
            return newCart;
        });
    };

    const getCartCount = () => {
        return Object.values(cartItems).reduce((total, count) => total + count, 0);
    };

    const getCartTotal = () => {
        return Object.keys(cartItems).reduce((total, id) => {
            const product = products.find((p) => (p._id || p.id).toString() === id.toString());
            if (product) {
                return total + product.price * cartItems[id];
            }
            return total;
        }, 0);
    };

    const clearCart = () => {
        setCartItems({});
    };

    const contextValue = {
        products,
        cartItems,
        addToCart,
        removeFromCart,
        deleteFromCart,
        getCartCount,
        getCartTotal,
        search,
        setSearch,
        token,
        setToken,
        userData,
        setUserData,
        backendUrl,
        fetchProducts, // Expose this so admin can refresh after adding product
        clearCart
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};
