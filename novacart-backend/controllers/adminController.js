const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");

exports.getDashboardStats = async (req, res) => {
    try {
        // Basic Stats
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        // Total Revenue
        const revenueData = await Order.aggregate([
            { $match: { paymentStatus: "paid" } },
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);

        const totalRevenue = revenueData[0]?.totalRevenue || 0;

        // Monthly Revenue
        const monthlyRevenue = await Order.aggregate([
            { $match: { paymentStatus: "paid" } },
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    revenue: { $sum: "$totalAmount" }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        // Top Selling Products
        const topProducts = await Order.aggregate([
            { $unwind: "$orderItems" },
            {
                $group: {
                    _id: "$orderItems.product",
                    totalSold: { $sum: "$orderItems.quantity" }
                }
            },
            { $sort: { totalSold: -1 } },
            { $limit: 5 }
        ]);

        // Populate product info manually
        const populatedTopProducts = await Product.populate(topProducts, {
            path: "_id",
            select: "title price"
        });

        // Low Stock Products
        const lowStockProducts = await Product.find({ stock: { $lt: 5 } })
            .select("title stock");

        // Recent Orders
        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("user", "name email");

        // User Growth (Monthly)
        const userGrowth = await User.aggregate([
            {
                $group: {
                    _id: { $month: "$createdAt" },
                    users: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } }
        ]);

        res.json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue,
            monthlyRevenue,
            topProducts: populatedTopProducts,
            lowStockProducts,
            recentOrders,
            userGrowth
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
