import React, { useEffect, useState } from 'react';
import adminService from '../adminService';
import { motion } from 'framer-motion';
import OrderList from '../components/OrderList';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const data = await adminService.getAllOrders();
            setOrders(data);
        } catch (error) {
            console.error("Failed to fetch orders", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div></div>;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
        >
            <h2 className="text-2xl font-bold text-white mb-6">Order Management</h2>
            <OrderList
                orders={orders}
                fetchOrders={fetchOrders}
            />
        </motion.div>
    );
};

export default AdminOrders;
