const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

async function validateauth(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({ message: "No token, unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }
        console.log("Authenticated successfully Chat Middleware")
        req.user = user; 
        next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid token", error: error.message });
    }
}

module.exports = { validateauth };
