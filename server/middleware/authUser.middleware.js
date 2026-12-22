const jwt = require('jsonwebtoken');
require('dotenv').config();

const protectRoute = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized User" });
    }

    try {
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({ success: false, message: "Server auth configuration error" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        next();
    } catch (error) {
        console.error("JWT verification error:", error.message);
        return res.status(401).json({ success: false, message: "Unauthorized User" });
    }
};

module.exports = { protectRoute };
