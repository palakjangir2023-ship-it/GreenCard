import express from "express";
import bcrypt from "bcrypt";
import productModel from "../models/Product.js";
import orderModel from "../models/Order.js";
import userModel from "../models/User.js";
import { authAdmin } from "../middleware/auth.js";

const vendorRouter = express.Router();

// 1. Get Vendor Profile
vendorRouter.get("/profile", authAdmin, async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await userModel.findById(userId).select("-password");
        res.json({ success: true, user });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 2. Vendor Profile update
vendorRouter.post("/update-profile", authAdmin, async (req, res) => {
    try {
        const { userId, shopName, contactDetails, vendorCategory } = req.body;
        const updatedUser = await userModel.findByIdAndUpdate(userId, {
            shopName, contactDetails, vendorCategory, role: 'admin'
        }, { new: true });
        
        res.json({ success: true, message: "Vendor profile updated", user: updatedUser });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 2. Add Product
vendorRouter.post("/add-product", authAdmin, async (req, res) => {
    try {
        const { userId, name, description, price, image, category, netQuantity } = req.body;
        const productData = {
            name, description, price, image, category, netQuantity, vendorId: userId
        };
        const product = new productModel(productData);
        await product.save();
        res.json({ success: true, message: "Product added successfully", product });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 3. Product List (Vendor specific)
vendorRouter.get("/products", authAdmin, async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json({ success: true, products });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Delete Product
vendorRouter.post("/delete-product", authAdmin, async (req, res) => {
    try {
        const { productId } = req.body;
        await productModel.findByIdAndDelete(productId);
        res.json({ success: true, message: "Product deleted" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Update Product
vendorRouter.post("/update-product", authAdmin, async (req, res) => {
    try {
        const { productId, name, description, price, image, category, netQuantity } = req.body;
        await productModel.findByIdAndUpdate(productId, {
            name, description, price, image, category, netQuantity
        });
        res.json({ success: true, message: "Product updated" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 4. Order Management
vendorRouter.get("/orders", authAdmin, async (req, res) => {
    try {
        const orders = await orderModel.find({}).populate('products.productId').populate('deliveryPartnerId', 'name email').sort({ date: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 5. Sales Report
vendorRouter.get("/sales", authAdmin, async (req, res) => {
    try {
        const orders = await orderModel.find({
            status: 'Delivered'
        });

        let totalRevenue = 0;
        let totalSales = 0;

        orders.forEach(order => {
            order.products.forEach(item => {
                totalRevenue += item.price * item.quantity;
                totalSales += item.quantity;
            });
        });

        res.json({ success: true, totalSales, totalRevenue });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 5. Update Order Status
vendorRouter.post("/update-status", authAdmin, async (req, res) => {
    try {
        const { orderId, status } = req.body;
        if (!orderId || !status) {
            return res.json({ success: false, message: "Order ID and status are required" });
        }

        const validStatuses = ["Pending", "Confirmed", "Assigned", "Delivered", "Cancelled"];
        if (!validStatuses.includes(status)) {
            return res.json({ success: false, message: "Invalid status value" });
        }

        const order = await orderModel.findById(orderId);
        if (!order) {
            return res.json({ success: false, message: "Order not found" });
        }

        order.status = status;
        if (status === "Delivered") {
            order.payment = true;
        }
        await order.save();

        res.json({ success: true, message: `Order status updated to ${status} successfully`, order });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 6. Change Password
vendorRouter.post("/change-password", authAdmin, async (req, res) => {
    try {
        const { userId, currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.json({ success: false, message: "Both current and new password are required" });
        }
        
        const user = await userModel.findById(userId);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Incorrect current password" });
        }

        if (newPassword.length < 6) {
            return res.json({ success: false, message: "New password must be at least 6 characters long" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        
        user.password = hashedPassword;
        await user.save();

        res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 7. Get All Registered Riders
vendorRouter.get("/riders", authAdmin, async (req, res) => {
    try {
        const riders = await userModel.find({ role: 'rider' }).select("-password");
        res.json({ success: true, riders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// 8. Assign Rider to Order
vendorRouter.post("/assign-rider", authAdmin, async (req, res) => {
    try {
        const { orderId, riderId } = req.body;
        if (!orderId || !riderId) {
            return res.json({ success: false, message: "Order ID and Rider ID are required" });
        }

        const rider = await userModel.findById(riderId);
        if (!rider || rider.role !== 'rider') {
            return res.json({ success: false, message: "Rider not found or invalid role" });
        }

        const order = await orderModel.findById(orderId);
        if (!order) {
            return res.json({ success: false, message: "Order not found" });
        }

        order.deliveryPartnerId = riderId;
        order.status = "Assigned";
        await order.save();

        res.json({ success: true, message: "Rider assigned successfully", order });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default vendorRouter;
