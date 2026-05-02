import React, { useState, useEffect } from 'react';
import { useCart } from '../../../context/CartContext';
import useAuth from '../../../hooks/useAuth';
import orderService from '../orderService';
import paymentService from '../paymentService';
import authService from '../../auth/authService';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, CheckCircle, Loader } from 'lucide-react';

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Address, 2: Payment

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
            // 1. Create Razorpay order on backend
            const totalAmount = getCartTotal();
            const { razorpayOrderId, amount, currency, keyId } = await paymentService.createRazorpayOrder(totalAmount);

            // 2. Open Razorpay Checkout Modal
            const options = {
                key: keyId,
                amount: amount,
                currency: currency,
                name: "NovaCart",
                description: "Purchase from NovaCart",
                order_id: razorpayOrderId,
                handler: async function (response) {
                    try {
                        // 3. Verify Payment
                        const paymentData = {
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                            orderItems: cart.map(item => ({
                                product: item._id,
                                quantity: item.quantity
                            })),
                            totalAmount,
                            shippingAddress: address,
                        };

                        const verifyResponse = await paymentService.verifyPayment(paymentData);
                        
                        if (verifyResponse.success) {
                            clearCart();
                            navigate(`/order-success?orderId=${verifyResponse.order._id}`);
                        }
                    } catch (verifyError) {
                        console.error("Payment verification failed", verifyError);
                        alert("Payment verification failed. If money was deducted, please contact support.");
                    }
                },
                prefill: {
                    name: user?.name || "",
                    email: user?.email || "",
                    contact: user?.phone || ""
                },
                theme: {
                    color: "#3b82f6" // Matches our primary theme
                }
            };

            const rzp1 = new window.Razorpay(options);
            
            rzp1.on('payment.failed', function (response){
                console.error("Payment failed", response.error);
                alert(`Payment Failed: ${response.error.description}`);
            });

            rzp1.open();

        } catch (error) {
            console.error("Failed to initiate payment", error);
            alert("Failed to initiate payment. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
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
                                        <p className="text-white font-medium">Pay with Razorpay</p>
                                        <p className="text-gray-500 text-xs">🔒 Secured connection (Credit/Debit/UPI)</p>
                                    </div>
                                </div>

                                <div className="pt-4 text-right flex justify-between items-center">
                                    <button onClick={() => setStep(1)} className="text-gray-400 hover:text-white transition-colors">Back</button>
                                    <button
                                        onClick={handlePlaceOrder}
                                        disabled={loading}
                                        className="bg-[#3399cc] hover:bg-[#2b82ad] text-white px-8 py-3 rounded-lg font-bold transition-colors flex items-center gap-2"
                                    >
                                        {loading ? <Loader className="animate-spin" size={20} /> : 'Proceed to Pay'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Success message handled by redirection */}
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
