import jwt from "jsonwebtoken";
import userModel from "../models/User.js";

const authUser = async (req, res, next) => {
    const { token } = req.headers;
    if (!token) {
        return res.json({ success: false, message: "No token provided, access denied" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "random_secret");
        req.body.userId = decoded.id;
        next();
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Invalid or expired token" });
    }
};

const authAdmin = async (req, res, next) => {
    const { token } = req.headers;
    if (!token) {
        return res.json({ success: false, message: "No token provided, access denied" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "random_secret");
        const user = await userModel.findById(decoded.id);
        
        if (!user || user.role !== 'admin') {
            return res.json({ success: false, message: "Access denied. Admin role required." });
        }

        req.body.userId = decoded.id;
        next();
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Invalid or expired token" });
    }
};

export { authUser, authAdmin };
