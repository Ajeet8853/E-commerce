const express = require("express");

const {
  createProduct,
  getProducts,
  getTrendingProducts,
  getAdminProducts,
  updateProduct,
  getSingleProduct,
  deleteProduct,
} = require("../Controllers/productControllers");

const upload = require("../Middleware/uploadMiddleware");
const protect = require("../Middleware/authMiddleware");
const adminOnly = require("../Middleware/adminMiddleware");

const router = express.Router();

// =======================
// Public Routes
// =======================

// Get All Active Products
router.get("/", getProducts);
// Get Single Product
router.get("/details/:id", getSingleProduct);

// Get Trending Products
router.get("/trending", getTrendingProducts);

// =======================
// Admin Routes
// =======================

// Get All Products
router.get("/admin", protect, adminOnly, getAdminProducts);

// Add Product
router.post(
  "/",
  protect,
  adminOnly,
  upload.array("images", 5), // Maximum 5 Images
  createProduct
);

// Update Product
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.array("images", 5),
  updateProduct
);

// Delete Product
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteProduct
);

module.exports = router;