import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ShoppingBag, List } from 'lucide-react';

const OrderSuccess = () => {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get('orderId');
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center justify-center text-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,197,94,0.4)]"
            >
                <CheckCircle size={48} className="text-white" />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h1 className="text-4xl font-bold text-white mb-4">Payment Successful!</h1>
                <p className="text-gray-400 text-lg mb-2">Thank you for your purchase.</p>
                
                {orderId && (
                    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 inline-block mt-4 mb-8">
                        <p className="text-gray-400 text-sm">Order ID</p>
                        <p className="text-white font-mono text-lg">{orderId}</p>
                    </div>
                )}
                
                <div className="flex items-center justify-center gap-2 mb-8">
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium border border-green-500/30">
                        Payment Confirmed
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button
                        onClick={() => navigate('/orders')}
                        className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors border border-gray-700"
                    >
                        <List size={20} /> View Orders
                    </button>
                    <button
                        onClick={() => navigate('/shop')}
                        className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg shadow-primary/25"
                    >
                        <ShoppingBag size={20} /> Continue Shopping
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default OrderSuccess;
