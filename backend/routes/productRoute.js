import express from "express";
import productModel from "../models/Product.js";
import reviewModel from "../models/Review.js";
import orderModel from "../models/Order.js";
import userModel from "../models/User.js";
import { authUser } from "../middleware/auth.js";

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
        const { name, description, price, oldPrice, category, image, rating, netQuantity } = req.body;

        const productData = {
            name, description, price, category, image, rating, oldPrice, netQuantity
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

// Add or update a product review (Only for customers who purchased the product)
productRouter.post("/review/add", authUser, async (req, res) => {
    try {
        const { userId, productId, rating, comment } = req.body;

        if (!productId || !rating || !comment) {
            return res.json({ success: false, message: "Product ID, rating, and comment are required" });
        }

        const ratingNum = Number(rating);
        if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
            return res.json({ success: false, message: "Rating must be a number between 1 and 5" });
        }

        // 1. Verify if user has purchased this product
        const hasPurchased = await orderModel.findOne({
            userId,
            "products.productId": productId
        });

        if (!hasPurchased) {
            return res.json({ success: false, message: "You can only review products you have purchased." });
        }

        // 2. Get user name
        const user = await userModel.findById(userId);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        // 3. Upsert review
        await reviewModel.findOneAndUpdate(
            { productId, userId },
            { 
                productId, 
                userId, 
                userName: user.name, 
                rating: ratingNum, 
                comment,
                date: Date.now()
            },
            { upsert: true, new: true }
        );

        // 4. Recalculate average rating for product
        const reviews = await reviewModel.find({ productId });
        const avgRating = reviews.reduce((sum, rev) => sum + rev.rating, 0) / reviews.length;

        // Update product rating (rounded to integer for frontend star mapping)
        await productModel.findByIdAndUpdate(productId, { rating: Math.round(avgRating) });

        res.json({ success: true, message: "Review submitted successfully" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Get reviews for a product
productRouter.get("/review/:productId", async (req, res) => {
    try {
        const { productId } = req.params;
        const reviews = await reviewModel.find({ productId }).sort({ date: -1 });
        res.json({ success: true, reviews });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default productRouter;
