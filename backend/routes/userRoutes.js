const express = require("express");

const {
    registerUser,
    loginUser,getProfile,getUsers,deleteUser
} = require("../Controllers/userControllers");
const protect = require("../Middleware/authMiddleware");
const adminOnly = require("../Middleware/adminMiddleware");

const router = express.Router();

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);
router.get("/profile", getProfile);
router.get("/",protect,adminOnly,getUsers);
router.delete("/:id",protect,adminOnly,deleteUser);

module.exports = router;