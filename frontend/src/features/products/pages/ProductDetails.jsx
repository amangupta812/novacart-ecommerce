import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import productService from '../productService';
import { useCart } from '../../../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Star, Minus, Plus } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await productService.getProductById(id);
                setProduct(data);
            } catch (err) {
                setError('Failed to fetch product details');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div></div>;
    if (error) return <div className="text-red-500 text-center text-xl mt-20">{error}</div>;
    if (!product) return <div className="text-white text-center mt-20">Product not found</div>;

    return (
        <div className="min-h-screen pt-24 px-4 max-w-screen-xl mx-auto">
            <Link to="/shop" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft size={20} className="mr-2" /> Back to Shop
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Product Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-3xl overflow-hidden border border-gray-700 bg-gray-800/50 backdrop-blur-sm"
                >
                    <img
                        src={product.images?.[0]?.url || product.image || 'https://via.placeholder.com/600'}
                        alt={product.title}
                        className="w-full h-full object-cover max-h-[600px]"
                    />
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h1 className="text-4xl font-bold text-white mb-4">{product.title}</h1>

                    <div className="flex items-center mb-6">
                        <div className="flex text-yellow-400 mr-2">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={20} fill={i < Math.round(product.rating || 4.5) ? "currentColor" : "none"} className={i < Math.round(product.rating || 4.5) ? "" : "text-gray-600"} />
                            ))}
                        </div>
                        <span className="text-gray-400">({product.rating || 4.5} Rating)</span>
                    </div>

                    <p className="text-3xl font-bold text-primary mb-6">
                        ${Number(product.finalPrice || product.price || product.basePrice || 0).toFixed(2)}
                    </p>

                    <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                        {product.fullDescription || product.description || product.shortDescription}
                    </p>

                    {/* Add to Cart Section */}
                    <div className="flex items-center gap-6 mb-8">
                        <div className="flex items-center border border-gray-600 rounded-full">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="p-3 text-gray-300 hover:text-white transition-colors"
                            >
                                <Minus size={20} />
                            </button>
                            <span className="px-4 text-xl font-medium text-white">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="p-3 text-gray-300 hover:text-white transition-colors"
                            >
                                <Plus size={20} />
                            </button>
                        </div>

                        <button
                            onClick={() => addToCart(product, quantity)}
                            className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                        >
                            <ShoppingCart size={24} />
                            Add to Cart
                        </button>
                    </div>

                    <div className="border-t border-gray-700 pt-6">
                        <p className="text-gray-400 text-sm">
                            <span className="text-white font-medium">Category:</span> {product.category?.name || product.category || 'Uncategorized'}
                        </p>
                        <p className="text-gray-400 text-sm mt-2">
                            <span className="text-white font-medium">Stock:</span> {
                                (product.stockQuantity !== undefined ? product.stockQuantity : product.stock) > 0 ?
                                    <span className="text-green-400">In Stock ({product.stockQuantity !== undefined ? product.stockQuantity : product.stock})</span> :
                                    <span className="text-red-500">Out of Stock</span>
                            }
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetails;
