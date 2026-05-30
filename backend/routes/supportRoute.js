import express from "express";
import supportTicketModel from "../models/SupportTicket.js";
import newsletterModel from "../models/Newsletter.js";

const supportRouter = express.Router();

// Create a support ticket / inquiry
supportRouter.post("/contact", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        if (!name || !email || !subject || !message) {
            return res.json({ success: false, message: "All fields are required" });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.json({ success: false, message: "Please provide a valid email address" });
        }

        const newTicket = new supportTicketModel({
            name,
            email,
            subject,
            message
        });

        await newTicket.save();
        res.json({ success: true, message: "Thank you! Your message has been received. We will get back to you shortly." });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Subscribe to newsletter
supportRouter.post("/newsletter/subscribe", async (req, res) => {
    try {
        const { email } = req.body;
        
        if (!email) {
            return res.json({ success: false, message: "Email is required" });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.json({ success: false, message: "Please provide a valid email address" });
        }

        const exists = await newsletterModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "This email address is already subscribed!" });
        }

        const newSub = new newsletterModel({ email });
        await newSub.save();
        
        res.json({ success: true, message: "Thank you for subscribing to our newsletter!" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

// Get all support tickets
supportRouter.get("/tickets", async (req, res) => {
    try {
        const tickets = await supportTicketModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, tickets });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
});

export default supportRouter;
