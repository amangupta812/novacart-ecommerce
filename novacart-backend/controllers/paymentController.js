const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/Order");

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 🔹 Create Razorpay Order
exports.createRazorpayOrder = async (req, res) => {
    try {
        const { amount, currency = "INR" } = req.body;

        const options = {
            amount: Math.round(amount * 100), // amount in the smallest currency unit
            currency,
            receipt: `receipt_order_${Math.floor(Math.random() * 100000)}`,
        };

        const order = await razorpay.orders.create(options);

        res.json({
            razorpayOrderId: order.id,
            amount: order.amount,
            currency: order.currency,
            keyId: process.env.RAZORPAY_KEY_ID,
        });
    } catch (error) {
        console.error("Razorpay Create Order Error:", error);
        res.status(500).json({ message: "Failed to create Razorpay order" });
    }
};

// 🔹 Verify Payment & Create NovaCart Order
exports.verifyPayment = async (req, res) => {
    try {
        const {
            razorpayOrderId,
            razorpayPaymentId,
            razorpaySignature,
            orderItems,
            totalAmount,
            shippingAddress,
        } = req.body;

        // Verify Signature
        const body = razorpayOrderId + "|" + razorpayPaymentId;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest("hex");

        const isAuthentic = expectedSignature === razorpaySignature;

        if (!isAuthentic) {
            return res.status(400).json({ message: "Payment verification failed. Signature mismatch." });
        }

        // Signature is valid. Create the Order in DB.
        const newOrder = await Order.create({
            user: req.user.id,
            orderItems,
            totalAmount,
            shippingAddress,
            paymentStatus: "paid",
            razorpayOrderId,
            razorpayPaymentId,
        });

        res.status(201).json({
            success: true,
            message: "Payment verified successfully",
            order: newOrder,
        });
    } catch (error) {
        console.error("Razorpay Verify Payment Error:", error);
        res.status(500).json({ message: "Failed to verify payment and create order" });
    }
};
