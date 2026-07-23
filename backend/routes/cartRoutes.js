const express = require("express");

const {
    addToCart,
    getCart,
    updateCart,
    deleteCart,
} = require("../Controllers/cartControllers");

const protect = require("../Middleware/authMiddleware");

const router = express.Router();

// ==========================
// Cart Routes
// ==========================

router.post("/add", protect, addToCart);
router.get("/", protect, getCart);
router.put("/:id", protect, updateCart);
router.delete("/:id", protect, deleteCart);

module.exports = router;