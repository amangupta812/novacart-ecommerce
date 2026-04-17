const Order = require("../models/Order");

// 🔹 Create Order (User)
exports.createOrder = async (req, res) => {
    try {
        const { orderItems, totalAmount, shippingAddress } = req.body;

        const order = await Order.create({
            user: req.user.id,
            orderItems,
            totalAmount,
            shippingAddress,
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get My Orders (User)
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate("orderItems.product", "title price");

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get All Orders (Admin)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("orderItems.product", "title price");

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Update Order Status (Admin)
exports.updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        order.orderStatus = req.body.orderStatus || order.orderStatus;
        order.paymentStatus = req.body.paymentStatus || order.paymentStatus;

        const updatedOrder = await order.save();

        res.json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 🔹 Get Admin Stats
exports.getAdminStats = async (req, res) => {
    try {
        const orders = await Order.find();
        const users = await require("../models/User").find(); // Import User model properly if needed

        const totalOrders = orders.length;
        const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);
        const totalUsers = users.length;

        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("user", "name email");

        res.json({
            totalOrders,
            totalRevenue,
            totalUsers,
            recentOrders,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
