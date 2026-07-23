const express = require("express");

const {
  createBanner,
  getBanner,
  getAllBanner,
  updateBanner,
  deleteBanner,
} = require("../Controllers/bannerControllers");
const upload = require("../Middleware/uploadMiddleware");
const protect = require("../Middleware/authMiddleware");
const adminOnly = require("../Middleware/adminMiddleware");

const router = express.Router();

// =======================
// Public Route
// =======================

// Home Page Banner
router.get("/", getBanner);

// =======================
// Admin Routes
// =======================

// Get All Banners
router.get("/admin", protect, adminOnly, getAllBanner);

// Create Banner
router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"),
  createBanner
);

// Update Banner
router.put(
  "/:id",
  protect,
  adminOnly,
  upload.single("image"),
  updateBanner
);

// Delete Banner
router.delete("/:id", protect, adminOnly, deleteBanner);

module.exports = router;