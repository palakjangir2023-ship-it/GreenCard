import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} },
    role: { type: String, enum: ['customer', 'vendor', 'admin', 'rider'], default: 'customer' },
    shopName: { type: String },
    contactDetails: { type: String },
    vendorCategory: { type: String },
}, { minimize: false, timestamps: true });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;
