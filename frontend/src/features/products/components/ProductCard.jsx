import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../../../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    // Backward compatibility
    const image = product.images?.[0]?.url || product.image || 'https://via.placeholder.com/300';
    const price = product.finalPrice || product.price || product.basePrice || 0;
    const description = product.shortDescription || product.description || '';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden group relative"
        >
            <Link to={`/product/${product._id}`}>
                <div className="relative h-64 overflow-hidden">
                    <img
                        src={image}
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-semibold px-4 py-2 bg-primary rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            View Details
                        </span>
                    </div>
                </div>
            </Link>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white truncate w-2/3">{product.title}</h3>
                    <span className="text-primary font-bold text-lg">${Number(price).toFixed(2)}</span>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center text-yellow-400 text-sm">
                        <Star size={16} fill="currentColor" />
                        <span className="ml-1 text-gray-300">{product.rating || 4.5}</span>
                    </div>

                    <button
                        onClick={() => addToCart(product)}
                        className="p-2 bg-gray-700 hover:bg-primary text-white rounded-full transition-colors"
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
