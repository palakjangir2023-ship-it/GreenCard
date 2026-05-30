import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
    products: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'product', required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
        vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true }
    }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Assigned', 'Delivered', 'Cancelled'], default: 'Pending' },
    deliveryPartnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'user' },
    address: { type: Object, required: true },
    paymentMethod: { type: String, default: "COD" },
    payment: { type: Boolean, default: false },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

const orderModel = mongoose.models.order || mongoose.model("order", orderSchema);
export default orderModel;
