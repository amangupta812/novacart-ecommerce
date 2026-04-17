import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import productService from '../../products/productService';
import { useCart } from '../../../context/CartContext';

const HomeProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative bg-gray-800/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition-all duration-300"
        >
            <div className="relative h-72 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-center z-10">
                    <button
                        onClick={() => addToCart(product)}
                        className="flex-1 bg-white text-gray-900 py-2.5 rounded-full font-bold text-sm hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
                    >
                        <ShoppingCart size={16} /> Add to Cart
                    </button>
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-white font-bold text-lg mb-1 truncate">{product.title}</h3>
                <div className="flex justify-between items-center">
                    <span className="text-purple-400 font-bold text-xl">${product.price}</span>
                    <div className="flex items-center gap-1 text-yellow-400 text-sm">
                        <Star size={14} fill="currentColor" />
                        <span>{product.rating || 4.5}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const FeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await productService.getAllProducts();
                setProducts(data.slice(0, 4)); // Get top 4
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <section id="trending" className="py-24 px-4 bg-gradient-to-b from-gray-900 to-gray-800/50">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Products</span>
                        </h2>
                        <p className="text-gray-400 max-w-lg text-lg">
                            Hot picks from our premium collection. Grab them while stocks last.
                        </p>
                    </motion.div>

                    <Link to="/shop" className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium">
                        View All Products <ArrowRight size={20} />
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-96 bg-gray-800/50 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map(product => (
                            <HomeProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}

                <div className="mt-12 text-center md:hidden">
                    <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-full font-medium hover:bg-gray-700 transition-colors">
                        View All Products <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
