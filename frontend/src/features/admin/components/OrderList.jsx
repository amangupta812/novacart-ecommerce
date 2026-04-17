import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, ChevronDown, ChevronUp, Edit2, Save, X } from 'lucide-react';
import adminService from '../adminService';

const OrderList = ({ orders, fetchOrders }) => {
    const [expandedOrder, setExpandedOrder] = useState(null);
    const [editingOrder, setEditingOrder] = useState(null);
    const [statusUpdate, setStatusUpdate] = useState('');

    const toggleOrder = (orderId) => {
        setExpandedOrder(expandedOrder === orderId ? null : orderId);
        if (editingOrder === orderId) {
            setEditingOrder(null);
        }
    };

    const handleEditClick = (order) => {
        setEditingOrder(order._id);
        setStatusUpdate(order.orderStatus);
    };

    const handleCancelEdit = () => {
        setEditingOrder(null);
        setStatusUpdate('');
    };

    const handleUpdateStatus = async (orderId) => {
        try {
            await adminService.updateOrderStatus(orderId, statusUpdate);
            setEditingOrder(null);
            fetchOrders(); // Refresh order list
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Failed to update status");
        }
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

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-gray-400">
                    <thead className="bg-gray-700/50 text-gray-300 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Total</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {orders.map((order) => (
                            <React.Fragment key={order._id}>
                                <tr className="hover:bg-gray-700/30 transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm text-white">#{order._id.slice(-6).toUpperCase()}</td>
                                    <td className="px-6 py-4 text-white">
                                        {order.user?.name || 'Unknown User'}<br />
                                        <span className="text-xs text-gray-500">{order.user?.email}</span>
                                    </td>
                                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 font-bold text-white">${order.totalAmount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        {editingOrder === order._id ? (
                                            <select
                                                value={statusUpdate}
                                                onChange={(e) => setStatusUpdate(e.target.value)}
                                                className="bg-gray-900 border border-gray-600 text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2"
                                            >
                                                <option value="processing">Processing</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                            </select>
                                        ) : (
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${getStatusColor(order.orderStatus)}`}>
                                                {getStatusIcon(order.orderStatus)}
                                                {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {editingOrder === order._id ? (
                                                <>
                                                    <button onClick={() => handleUpdateStatus(order._id)} className="text-green-400 hover:text-green-300 p-1"><Save size={18} /></button>
                                                    <button onClick={handleCancelEdit} className="text-red-400 hover:text-red-300 p-1"><X size={18} /></button>
                                                </>
                                            ) : (
                                                <button onClick={() => handleEditClick(order)} className="text-blue-400 hover:text-blue-300 p-1"><Edit2 size={18} /></button>
                                            )}
                                            <button
                                                onClick={() => toggleOrder(order._id)}
                                                className="text-gray-400 hover:text-white p-1"
                                            >
                                                {expandedOrder === order._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                {expandedOrder === order._id && (
                                    <tr>
                                        <td colSpan="6" className="bg-gray-800/20 p-6 border-b border-gray-700">
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                                            >
                                                <div>
                                                    <h4 className="text-sm font-bold text-white mb-3">Order Items</h4>
                                                    <ul className="space-y-2">
                                                        {order.orderItems.map(item => (
                                                            <li key={item._id} className="flex justify-between text-sm">
                                                                <span className="text-gray-300">{item.product?.title || "Item removed"} <span className="text-gray-500">x{item.quantity}</span></span>
                                                                <span className="text-white">${((item.product?.price || 0) * item.quantity).toFixed(2)}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-bold text-white mb-3">Shipping Details</h4>
                                                    <p className="text-sm text-gray-400">
                                                        {order.shippingAddress?.address}<br />
                                                        {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode}<br />
                                                        {order.shippingAddress?.country}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        </td>
                                    </tr>
                                )}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderList;
