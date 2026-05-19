import express from "express";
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
        const { userId, name, description, price, image, category } = req.body;
        const productData = {
            name, description, price, image, category, vendorId: userId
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
        const { productId, name, description, price, image, category } = req.body;
        await productModel.findByIdAndUpdate(productId, {
            name, description, price, image, category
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
        const orders = await orderModel.find({}).populate('products.productId').sort({ date: -1 });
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

export default vendorRouter;
