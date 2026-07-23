const express = require("express");

const {
  createCategory,
  getCategories,
  getAllCategories,
  updateCategory,
  deleteCategory,
} = require("../Controllers/categoryControllers");

const upload = require("../Middleware/uploadMiddleware");
const protect = require("../Middleware/authMiddleware");
const adminOnly = require("../Middleware/adminMiddleware");

const router = express.Router();

// =======================
// Public Routes
// =======================
router.post("/test", (req, res) => {
  console.log("BODY =>", req.body);
  res.json(req.body);
});
// Home Page Categories
router.get("/", getCategories);

// =======================
// Admin Routes
// =======================

// Get All Categories
router.get("/admin", protect, adminOnly, getAllCategories);

// Create Category
router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),
  createCategory
);

// Update Category
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.single("image"),
  updateCategory
);

// Delete Category
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteCategory
);

module.exports = router;