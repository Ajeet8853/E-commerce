const jwt = require("jsonwebtoken");
const User = require("../models/userModels");

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.user = await User.findById(decoded.id).select("-password");

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found",
                });
            }

            next();

        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Invalid Token",
            });
        }
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access Denied. No Token Provided",
        });
    }
};

module.exports = protect;