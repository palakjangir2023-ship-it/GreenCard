import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());

import { MongoMemoryServer } from 'mongodb-memory-server';

// MongoDB connection
const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI;
        console.log("Attempting to connect to MongoDB with URL:", mongoUri ? "Atlas URL (hidden)" : "UNDEFINED");
        
        try {
            // Try connecting to Atlas with a 5 second timeout
            await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
            console.log("MongoDB Connected Successfully to Atlas!");
        } catch (err) {
            console.log("Atlas connection failed or timed out.");
            console.log("Starting In-Memory MongoDB as a fallback...");
            
            const mongoServer = await MongoMemoryServer.create();
            const fallbackUri = mongoServer.getUri();
            
            await mongoose.connect(fallbackUri);
            console.log("Connected to local In-Memory MongoDB Successfully!");
            console.log("Note: Data saved here will be cleared when the server restarts.");
        }
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
    }
};

connectDB();

// Routes
app.get("/", (req, res) => {
    res.send("GreenCart API is running...");
});

// Import routers
import productRouter from "./routes/productRoute.js";
import userRouter from "./routes/userRoute.js";
import vendorRouter from "./routes/vendorRoute.js";
import orderRouter from "./routes/orderRoute.js";
import supportRouter from "./routes/supportRoute.js";
import riderRouter from "./routes/riderRoute.js";

app.use("/api/products", productRouter);
app.use("/api/users", userRouter);
app.use("/api/vendors", vendorRouter);
app.use("/api/orders", orderRouter);
app.use("/api/support", supportRouter);
app.use("/api/riders", riderRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
