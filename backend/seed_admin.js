import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

// Define user schema locally for the script
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} },
    role: { type: String, enum: ['customer', 'vendor'], default: 'customer' },
    shopName: { type: String },
    contactDetails: { type: String },
    vendorCategory: { type: String },
}, { minimize: false, timestamps: true });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

const seedAdmin = async () => {
    try {
        console.log("Connecting to MongoDB...");
        // This is a bit tricky with the memory server, since we don't know the exact URI outside of the server process.
        // It's better to create an API route in server.js to create the admin user.
    } catch (err) {
        console.error(err);
    }
}
