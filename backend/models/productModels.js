const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    // Product Name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Product Description
    description: {
      type: String,
      required: true,
    },

    // Product Category
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    // Brand Name
    brand: {
      type: String,
      default: "",
    },

    // Original Price
    price: {
      type: Number,
      required: true,
    },

    // Discount Price
    discountPrice: {
      type: Number,
      default: 0,
    },

    // Available Stock
    stock: {
      type: Number,
      default: 0,
    },

    // Multiple Images
    images: [
      {
        type: String,
      },
    ],

    // Home Page Trending Products
    isTrending: {
      type: Boolean,
      default: false,
    },

    // Home Page Featured Products
    isFeatured: {
      type: Boolean,
      default: false,
    },

    // Product Status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);