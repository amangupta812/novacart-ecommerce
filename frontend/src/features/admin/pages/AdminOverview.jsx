import React, { useEffect, useState } from 'react';
import adminService from '../adminService';
import productService from '../../products/productService';
import { motion } from 'framer-motion';
import StatsGrid from '../components/StatsGrid';
import RecentOrders from '../components/RecentOrders';

const AdminOverview = () => {
    const [stats, setStats] = useState(null);
    const [productsCount, setProductsCount] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [statsRes, productsRes] = await Promise.all([
                adminService.getStats(),
                productService.getAllProducts()
            ]);
            setStats(statsRes);
            setProductsCount(productsRes.length);
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div></div>;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
        >
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
            <p className="text-gray-400 mb-8">Welcome back to your admin dashboard.</p>

            <StatsGrid stats={stats} productsCount={productsCount} />
            <RecentOrders orders={stats?.recentOrders} />
        </motion.div>
    );
};

export default AdminOverview;
