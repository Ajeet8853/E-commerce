const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const cartRoutes = require("./routes/cartRoutes");
const authRoutes= require("./routes/userRoutes");
const bannerRoutes= require("./routes/bannerRoutes");
const categoryRoutes=require("./routes/categoryRoutes");
const productRoutes= require("./routes/productRoutes");
const userRoutes= require("./routes/userRoutes");

const app = express();

const path = require("path");
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/banner", bannerRoutes);
app.use("/api/categories",categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/cart", cartRoutes);
app.use("/api/users", userRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Server is running here");
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

