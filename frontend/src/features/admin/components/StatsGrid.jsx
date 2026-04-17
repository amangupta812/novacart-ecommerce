import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShoppingBag, DollarSign, Package, TrendingUp } from 'lucide-react';

const StatsGrid = ({ stats, productsCount }) => {
    const StatCard = ({ title, value, icon: Icon, color }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-6 rounded-2xl"
        >
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-400 text-sm font-medium">{title}</p>
                    <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
                </div>
                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon size={24} className="text-white" />
                </div>
            </div>
        </motion.div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Revenue" value={`$${stats?.totalRevenue?.toLocaleString() || 0}`} icon={DollarSign} color="bg-green-600" />
            <StatCard title="Total Orders" value={stats?.totalOrders || 0} icon={ShoppingBag} color="bg-blue-600" />
            <StatCard title="Total Products" value={productsCount} icon={Package} color="bg-purple-600" />
            <StatCard title="Total Users" value={stats?.totalUsers || 0} icon={Users} color="bg-orange-600" />
        </div>
    );
};

export default StatsGrid;
