import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import productService from '../productService';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';

const Shop = () => {
    const [searchParams] = useSearchParams();
    const urlCategory = searchParams.get('category');

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState(urlCategory || 'all');

    useEffect(() => {
        if (urlCategory) {
            setCategory(urlCategory);
        }
    }, [urlCategory]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await productService.getAllProducts();
                setProducts(data);
            } catch (err) {
                setError('Failed to fetch products');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const getCategoryName = (cat) => cat?.name || (typeof cat === 'string' ? cat : 'Uncategorized');
    const getCategorySlug = (cat) => cat?.slug || cat?.name?.toLowerCase() || (typeof cat === 'string' ? cat.toLowerCase() : 'uncategorized');

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
        const isMatch = category === 'all' || 
                        getCategorySlug(product.category) === category.toLowerCase() || 
                        getCategoryName(product.category).toLowerCase() === category.toLowerCase();
        return matchesSearch && isMatch;
    });

    const categories = ['all', ...new Set(products.map(p => getCategoryName(p.category)))];

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-4xl font-bold text-white mb-6">Shop Collection</h1>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-800/30 p-4 rounded-xl backdrop-blur-sm border border-gray-700">
                    <div className="relative w-full md:w-1/3">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${category === cat
                                    ? 'bg-primary text-white'
                                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                    }`}
                            >
                                {cat ? cat.charAt(0).toUpperCase() + cat.slice(1) : ''}
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Product Grid */}
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : error ? (
                <div className="text-red-500 text-center text-xl">{error}</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="col-span-full text-center text-gray-400 py-12">
                            No products found matching your criteria.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Shop;
