import React from 'react';
import { useCart } from '../../../context/CartContext';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-4">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6"
                >
                    <ShoppingBag size={48} className="text-gray-400" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-4">Your Cart is Empty</h2>
                <p className="text-gray-400 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Explore our collection and find something you love.</p>
                <Link to="/shop" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-medium transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart ({cart.length} items)</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 space-y-4">
                    {cart.map((item) => {
                        // Backward compatibility
                        const image = item.images?.[0]?.url || item.image || 'https://via.placeholder.com/300';
                        const price = item.finalPrice || item.price || item.basePrice || 0;

                        return (
                            <motion.div
                                key={item._id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 p-4 rounded-xl flex items-center gap-4"
                            >
                                <div className="w-24 h-24 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={image} alt={item.title} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-lg font-semibold text-white link-clamp-1">{item.title}</h3>
                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                    <p className="text-primary font-bold mb-2">${Number(price).toFixed(2)}</p>

                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                            className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:bg-gray-700 transition-colors"
                                        >
                                            -
                                        </button>
                                        <span className="text-white w-8 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                            className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-300 hover:bg-gray-700 transition-colors"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Order Summary */}
                <div className="lg:w-96">
                    <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span className="text-white">${getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span className="text-white">Free</span>
                            </div>
                            <div className="border-t border-gray-700 pt-4 flex justify-between text-lg font-bold text-white">
                                <span>Total</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                        </div>

                        <Link to="/checkout" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group">
                            Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
