import express from "express";
import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userRouter = express.Router();

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || "random_secret", { expiresIn: "30d" });
}

// Register User
userRouter.post("/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const validRoles = ["customer", "vendor", "admin", "rider"];
        const userRole = validRoles.includes(role) ? role : "customer";

        const newUser = new userModel({ name, email, password: hashedPassword, role: userRole });
        const user = await newUser.save();

        const token = createToken(user._id);
        res.json({ success: true, token, user: { name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Login User
userRouter.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User doesn't exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            const token = createToken(user._id);
            res.json({ success: true, token, user: { name: user.name, email: user.email, role: user.role } });
        } else {
            res.json({ success: false, message: "Invalid credentials" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});
// Quick Admin Creator (For development/testing)
userRouter.post("/create-admin", async (req, res) => {
    try {
        const email = "admin@greencart.com";
        const password = "password123";
        
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: true, message: "Admin user already exists. Email: admin@greencart.com, Password: password123" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({ 
            name: "Admin User", 
            email: email, 
            password: hashedPassword,
            role: "vendor",
            shopName: "GreenCart Official",
            contactDetails: "admin@greencart.com",
            vendorCategory: "All Categories"
        });
        const user = await newUser.save();

        res.json({ success: true, message: "Admin user created successfully! Email: admin@greencart.com, Password: password123" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default userRouter;
