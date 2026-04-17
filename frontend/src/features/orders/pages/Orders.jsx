import React, { useState, useEffect } from 'react';
import orderService from '../orderService';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, Truck, ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await orderService.getMyOrders();
                setOrders(data);
            } catch (error) {
                console.error("Failed to fetch orders", error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const toggleOrder = (orderId) => {
        setExpandedOrder(expandedOrder === orderId ? null : orderId);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'processing': return 'text-yellow-400 bg-yellow-400/10';
            case 'shipped': return 'text-blue-400 bg-blue-400/10';
            case 'delivered': return 'text-green-400 bg-green-400/10';
            default: return 'text-gray-400 bg-gray-400/10';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'processing': return <Clock size={16} />;
            case 'shipped': return <Truck size={16} />;
            case 'delivered': return <CheckCircle size={16} />;
            default: return <Package size={16} />;
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-24 text-center text-white">
                <p>Loading orders...</p>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6">
                    <Package size={48} className="text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">No Orders Yet</h2>
                <p className="text-gray-400 mb-6">You haven't placed any orders yet.</p>
                <Link to="/shop" className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 max-w-screen-xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <ShoppingBag /> My Orders
            </h1>

            <div className="space-y-4">
                {orders.map((order) => (
                    <motion.div
                        key={order._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden"
                    >
                        {/* Order Header */}
                        <div
                            className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-gray-700/30 transition-colors"
                            onClick={() => toggleOrder(order._id)}
                        >
                            <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                                <div>
                                    <p className="text-sm text-gray-400">Order ID</p>
                                    <p className="text-white font-mono text-sm">#{order._id.slice(-6).toUpperCase()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Date</p>
                                    <p className="text-white text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Total</p>
                                    <p className="text-white font-bold text-sm">${order.totalAmount.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 border border-white/5 ${getStatusColor(order.orderStatus)}`}>
                                    {getStatusIcon(order.orderStatus)}
                                    {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                                </span>
                                {expandedOrder === order._id ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
                            </div>
                        </div>

                        {/* Order Details (Expandable) */}
                        {expandedOrder === order._id && (
                            <div className="border-t border-gray-700 p-6 bg-gray-800/20">
                                <h3 className="text-white font-semibold mb-4">Items</h3>
                                <div className="space-y-3 mb-6">
                                    {order.orderItems.map((item) => (
                                        <div key={item._id} className="flex justify-between items-center text-sm">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-700 rounded overflow-hidden">
                                                    {/* Placeholder for image if not in order object, likely need populate in backend to include image */}
                                                    {/* Assuming backend populate 'product' only includes title price. 
                                                       Let's check backend controller... populates 'title price'. Image missing.
                                                       Use a placeholder icon for now. */}
                                                    <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">IMG</div>
                                                </div>
                                                <div>
                                                    <p className="text-white">{item.product?.title || "Product Removed"}</p>
                                                    <p className="text-gray-500">Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                            <p className="text-white font-medium">${(item.quantity * (item.product?.price || 0)).toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-700/50">
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Shipping Address</h4>
                                        <p className="text-gray-400 text-sm">
                                            {order.shippingAddress?.address}<br />
                                            {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}<br />
                                            {order.shippingAddress?.country}
                                        </p>
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-300 mb-2">Payment Info</h4>
                                        <p className="text-gray-400 text-sm">Status: <span className={order.paymentStatus === 'paid' ? 'text-green-400' : 'text-yellow-400'}>{order.paymentStatus}</span></p>
                                        <p className="text-gray-400 text-sm">Method: Credit Card</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
