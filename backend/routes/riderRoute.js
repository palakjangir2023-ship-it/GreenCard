import express from "express";
import orderModel from "../models/Order.js";
import userModel from "../models/User.js";
import { authUser } from "../middleware/auth.js";

const riderRouter = express.Router();

// Helper middleware to ensure the authenticated user is a rider
const verifyRider = async (req, res, next) => {
    try {
        const { userId } = req.body;
        const user = await userModel.findById(userId);
        if (!user || user.role !== 'rider') {
            return res.json({ success: false, message: "Access denied. Rider role required." });
        }
        next();
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

// 1. Get Assigned Orders
riderRouter.get("/orders", authUser, verifyRider, async (req, res) => {
    try {
        const { userId } = req.body;
        const orders = await orderModel.find({ deliveryPartnerId: userId })
            .populate('products.productId')
            .sort({ date: -1 });
            
        res.json({ success: true, orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 2. Update Delivery Status
riderRouter.post("/update-status", authUser, verifyRider, async (req, res) => {
    try {
        const { userId, orderId, status } = req.body;
        if (!orderId || !status) {
            return res.json({ success: false, message: "Order ID and status are required" });
        }

        const validStatuses = ["Delivered", "Cancelled"];
        if (!validStatuses.includes(status)) {
            return res.json({ success: false, message: "Invalid status value" });
        }

        const order = await orderModel.findOne({ _id: orderId, deliveryPartnerId: userId });
        if (!order) {
            return res.json({ success: false, message: "Order not found or not assigned to you" });
        }

        order.status = status;
        if (status === "Delivered") {
            order.payment = true;
        }
        await order.save();

        res.json({ success: true, message: `Status updated to ${status} successfully`, order });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default riderRouter;
