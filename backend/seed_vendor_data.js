import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import userModel from "./models/User.js";
import productModel from "./models/Product.js";
import orderModel from "./models/Order.js";

dotenv.config();

const seedData = async () => {
    try {
        const mongoUri = process.env.MONGO_URI;
        if (!mongoUri) {
            throw new Error("MONGO_URI not found in .env");
        }

        console.log("Connecting to MongoDB...");
        await mongoose.connect(mongoUri);
        console.log("Connected Successfully!");

        // 1. Clear existing dummy data
        console.log("Cleaning old dummy data...");
        await userModel.deleteMany({ email: { $in: ["admin@test.com", "customer@test.com"] } });
        await productModel.deleteMany({});
        await orderModel.deleteMany({});

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("password123", salt);

        // 2. Create Admin
        console.log("Creating dummy admin...");
        const admin = new userModel({
            name: "Site Admin",
            email: "admin@test.com",
            password: hashedPassword,
            role: "admin",
            shopName: "Green Fresh Admin",
            contactDetails: "admin@test.com",
            vendorCategory: "Management"
        });
        await admin.save();
        console.log("Admin created: admin@test.com / password123");

        // 3. Create Customer
        console.log("Creating dummy customer...");
        const customer = new userModel({
            name: "Test Customer",
            email: "customer@test.com",
            password: hashedPassword,
            role: "customer"
        });
        await customer.save();
        console.log("Customer created: customer@test.com / password123");

        // 4. Create Products (Original from data.js)
        console.log("Creating dummy products...");
        const products = [
            { name: "Potato 500g", category: "Vegetables", price: 35, oldPrice: 40, rating: 4, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&h=500&fit=crop", description: "Fresh organic potatoes", vendorId: admin._id },
            { name: "Tomato 1 kg", category: "Vegetables", price: 28, oldPrice: 30, rating: 4, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500&h=500&fit=crop", description: "Fresh farm tomatoes", vendorId: admin._id },
            { name: "Carrot 500g", category: "Vegetables", price: 44, oldPrice: 50, rating: 4, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&h=500&fit=crop", description: "Crunchy orange carrots", vendorId: admin._id },
            { name: "Spinach 500g", category: "Vegetables", price: 15, oldPrice: 18, rating: 4, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&h=500&fit=crop", description: "Leafy green spinach", vendorId: admin._id },
            { name: "Onion 500g", category: "Vegetables", price: 45, oldPrice: 50, rating: 4, image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&h=500&fit=crop", description: "Red organic onions", vendorId: admin._id },
            { name: "Fresh Apples 1kg", category: "Fruits", price: 120, oldPrice: 150, rating: 5, image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500&h=500&fit=crop", description: "Crispy sweet apples", vendorId: admin._id },
            { name: "Bananas 1 Dozen", category: "Fruits", price: 60, oldPrice: 70, rating: 4, image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500&h=500&fit=crop", description: "Ripe yellow bananas", vendorId: admin._id },
            { name: "Whole Wheat Bread", category: "Bakery", price: 40, oldPrice: 45, rating: 4, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&h=500&fit=crop", description: "Freshly baked whole wheat bread", vendorId: admin._id },
            { name: "Milk 1L", category: "Dairy", price: 65, oldPrice: 70, rating: 5, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500&h=500&fit=crop", description: "Pure fresh dairy milk", vendorId: admin._id },
            { name: "Coca-Cola 1.5L", category: "Drinks", price: 90, oldPrice: 95, rating: 4, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&h=500&fit=crop", description: "Refreshing cola drink", vendorId: admin._id },
        ];

        const savedProducts = await productModel.insertMany(products);
        console.log(`${savedProducts.length} products created.`);

        // 5. Create Orders
        console.log("Creating dummy orders...");
        const orders = [
            {
                userId: customer._id,
                products: [
                    {
                        productId: savedProducts[0]._id,
                        quantity: 2,
                        price: savedProducts[0].price,
                        vendorId: admin._id
                    },
                    {
                        productId: savedProducts[1]._id,
                        quantity: 1,
                        price: savedProducts[1].price,
                        vendorId: admin._id
                    }
                ],
                totalAmount: (savedProducts[0].price * 2) + (savedProducts[1].price * 1),
                status: "Delivered",
                address: { city: "New York", street: "123 Main St", zip: "10001" },
                paymentMethod: "COD",
                payment: true,
                date: new Date(Date.now() - 86400000) // 1 day ago
            }
        ];

        await orderModel.insertMany(orders);
        console.log("Orders created.");

        console.log("Database seeding completed successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedData();
