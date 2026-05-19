import express from "express";
import productModel from "../models/Product.js";

const productRouter = express.Router();

// Get all products
productRouter.get("/list", async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json({ success: true, products });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Add a single product (Admin/Seller)
productRouter.post("/add", async (req, res) => {
    try {
        const { name, description, price, oldPrice, category, image, rating } = req.body;

        const productData = {
            name, description, price, category, image, rating, oldPrice
        };

        const product = new productModel(productData);
        await product.save();
        res.json({ success: true, message: "Product added successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Seed data
productRouter.post("/seed", async (req, res) => {
    try {
        const seedProducts = [
            { name: "Potato 500g", description: "Fresh potato", category: "Vegetables", price: 35, oldPrice: 40, rating: 4, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&h=500&fit=crop" },
            { name: "Tomato 1 kg", description: "Fresh tomato", category: "Vegetables", price: 28, oldPrice: 30, rating: 4, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&h=500&fit=crop" },
            // ... Can add more static but this handles basic seeding
        ];
        await productModel.insertMany(seedProducts);
        res.json({ success: true, message: "Products Seeded" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
});

export default productRouter;
