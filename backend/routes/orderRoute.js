import express from "express";
import orderModel from "../models/Order.js";
import { authUser } from "../middleware/auth.js";

const orderRouter = express.Router();

// User Orders for Frontend
orderRouter.get("/userorders", authUser, async (req, res) => {
    try {
        const { userId } = req.body;
        const orders = await orderModel.find({ userId }).populate('products.productId').sort({ date: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Place Order (Simplified for history)
orderRouter.post("/place", authUser, async (req, res) => {
    try {
        const { userId, products, totalAmount, address } = req.body;
        const orderData = {
            userId,
            products,
            totalAmount,
            address,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        };
        const newOrder = new orderModel(orderData);
        await newOrder.save();
        res.json({ success: true, message: "Order Placed Successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default orderRouter;
