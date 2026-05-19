import { useContext, useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { ProductCard } from "../components/ProductCard";
import { categories } from "../assets/data";

const Products = () => {
    const { products, search } = useContext(ShopContext);
    const { category } = useParams();
    const [searchParams] = useSearchParams();
    const searchParam = searchParams.get("search");

    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        let filtered = [...products];

        if (category) {
            filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }

        const currentSearch = searchParam || search;
        if (currentSearch) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                p.category.toLowerCase().includes(currentSearch.toLowerCase())
            );
        }

        setFilteredProducts(filtered);
    }, [products, category, search, searchParam]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar filters (optional) */}
                <div className="w-full md:w-64 flex-shrink-0">
                    <h2 className="text-xl font-bold mb-4">Categories</h2>
                    <ul className="space-y-3">
                        <li>
                            <a href="/products" className={`block ${!category ? 'font-bold text-green-cart' : 'text-gray-600 hover:text-green-cart'}`}>
                                All Products
                            </a>
                        </li>
                        {categories.map((cat, idx) => (
                            <li key={idx}>
                                <a
                                    href={`/products/${cat.name.toLowerCase()}`}
                                    className={`block ${category === cat.name.toLowerCase() ? 'font-bold text-green-cart' : 'text-gray-600 hover:text-green-cart'}`}
                                >
                                    {cat.icon} {cat.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Product Grid */}
                <div className="flex-1">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 capitalize">
                        {category ? `${category} Products` : 'All Products'}
                        {(searchParam || search) && ` - Search: "${searchParam || search}"`}
                    </h1>

                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-16 bg-white border border-gray-100 rounded-xl">
                            <p className="text-xl text-gray-500">No products found matching your criteria.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product._id || product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
