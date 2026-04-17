import React, { useState, useEffect } from 'react';
import { useCart } from '../../../context/CartContext';
import useAuth from '../../../hooks/useAuth';
import orderService from '../orderService';
import authService from '../../auth/authService';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, CheckCircle, Loader } from 'lucide-react';

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Success

    // Address State
    const [address, setAddress] = useState({
        street: '',
        city: '',
        state: '',
        zip: '',
        country: ''
    });

    useEffect(() => {
        // Pre-fill address from user profile if available
        const fetchProfile = async () => {
            try {
                const data = await authService.getProfile();
                if (data.address) {
                    setAddress(data.address);
                }
            } catch (err) {
                console.error("Failed to fetch profile address", err);
            }
        };
        fetchProfile();
    }, []);

    const handleAddressChange = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            const orderData = {
                orderItems: cart.map(item => ({
                    product: item._id,
                    quantity: item.quantity
                })),
                shippingAddress: address,
                totalAmount: getCartTotal(),
                paymentMethod: 'Credit Card' // Mock payment method
            };

            await orderService.createOrder(orderData);
            clearCart();
            setStep(3); // Move to Success step
            setTimeout(() => {
                navigate('/orders'); // Redirect to Order History after a delay
            }, 3000);
        } catch (error) {
            console.error("Order Failed", error);
            alert("Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0 && step !== 3) {
        return (
            <div className="min-h-screen pt-24 pb-12 px-4 text-center">
                <h2 className="text-2xl text-white font-bold mb-4">Your Cart is Empty</h2>
                <button
                    onClick={() => navigate('/shop')}
                    className="bg-primary px-6 py-2 rounded-lg text-white font-medium"
                >
                    Go to Shop
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Steps */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Step 1: Shipping Address */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`bg-gray-800/50 backdrop-blur-sm border ${step === 1 ? 'border-primary' : 'border-gray-700'} rounded-2xl p-6 transition-colors`}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-700 text-gray-400'}`}>1</div>
                            <h2 className="text-xl font-bold text-white flex items-center gap-2"><MapPin size={20} /> Shipping Address</h2>
                        </div>

                        {step === 1 && (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-400 mb-1">Street Address</label>
                                    <input type="text" name="street" value={address.street} onChange={handleAddressChange} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-primary" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">City</label>
                                        <input type="text" name="city" value={address.city} onChange={handleAddressChange} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-primary" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">State</label>
                                        <input type="text" name="state" value={address.state} onChange={handleAddressChange} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-primary" required />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">ZIP Code</label>
                                        <input type="text" name="zip" value={address.zip} onChange={handleAddressChange} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-primary" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-1">Country</label>
                                        <input type="text" name="country" value={address.country} onChange={handleAddressChange} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white outline-none focus:border-primary" required />
                                    </div>
                                </div>
                                <div className="pt-4 text-right">
                                    <button
                                        onClick={() => setStep(2)}
                                        className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                    >
                                        Continue to Payment
                                    </button>
                                </div>
                            </div>
                        )}
                        {step > 1 && (
                            <div className="text-gray-400 text-sm">
                                {address.street}, {address.city}, {address.state}, {address.zip}, {address.country}
                                <button onClick={() => setStep(1)} className="ml-2 text-primary hover:underline text-xs">Edit</button>
                            </div>
                        )}
                    </motion.div>

                    {/* Step 2: Payment */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`bg-gray-800/50 backdrop-blur-sm border ${step === 2 ? 'border-primary' : 'border-gray-700'} rounded-2xl p-6 transition-colors`}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-700 text-gray-400'}`}>2</div>
                            <h2 className="text-xl font-bold text-white flex items-center gap-2"><CreditCard size={20} /> Payment Method</h2>
                        </div>

                        {step === 2 && (
                            <div>
                                <div className="bg-gray-900 border border-gray-700 p-4 rounded-xl flex items-center gap-4 mb-4 cursor-pointer ring-2 ring-primary">
                                    <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                                    </div>
                                    <div>
                                        <p className="text-white font-medium">Credit / Debit Card</p>
                                        <p className="text-gray-500 text-xs">Secure payment via Stripe (Mock)</p>
                                    </div>
                                </div>

                                <div className="pt-4 text-right flex justify-between items-center">
                                    <button onClick={() => setStep(1)} className="text-gray-400 hover:text-white transition-colors">Back</button>
                                    <button
                                        onClick={handlePlaceOrder}
                                        disabled={loading}
                                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition-colors flex items-center gap-2"
                                    >
                                        {loading ? <Loader className="animate-spin" size={20} /> : 'Place Order'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Success Message */}
                    {step === 3 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-green-500/10 border border-green-500/30 rounded-2xl p-8 text-center"
                        >
                            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle size={32} className="text-white" />
                            </div>
                            <h2 className="text-2xl font-bold text-green-400 mb-2">Order Placed Successfully!</h2>
                            <p className="text-gray-300">Thank you for your purchase. Redirecting you to your orders...</p>
                        </motion.div>
                    )}
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-800/50 backdrop-blur-md border border-gray-700 rounded-2xl p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
                        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                            {cart.map(item => (
                                <div key={item._id} className="flex justify-between items-center text-sm">
                                    <span className="text-gray-300 truncate w-32">{item.title}</span>
                                    <span className="text-gray-500">x{item.quantity}</span>
                                    <span className="text-white font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-gray-700 pt-4 space-y-2">
                            <div className="flex justify-between text-gray-400">
                                <span>Subtotal</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Shipping</span>
                                <span className="text-green-400">Free</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold text-white mt-2">
                                <span>Total</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
