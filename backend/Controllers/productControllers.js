const Product = require("../models/productModels");

// ===============================
// Create Product
// ===============================
const createProduct = async (req, res) => {
    try {
        console.log("BODY =>", req.body);
        console.log("FILES =>", req.files);
        const {
            name,
            description,
            category,
            brand,
            price,
            discountPrice,
            stock,
            isTrending,
            isFeatured,
            isActive,
        } = req.body;

        const images = req.files
            ? req.files.map((file) => file.filename)
            : [];

        const product = await Product.create({
            name,
            description,
            category,
            brand,
            price,
            discountPrice,
            stock,
            images,
            isTrending,
            isFeatured,
            isActive,
        });

        res.status(201).json({
            success: true,
            message: "Product Added Successfully",
            data: product,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Public Products
// ===============================
const getProducts = async (req, res) => {

    try {

        const products = await Product.find({ isActive: true })
            .populate("category", "name");

        res.status(200).json({
            success: true,
            data: products,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};


// ===============================
// Get Single Product
// ===============================

const getSingleProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate("category", "name");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found",
            });
        }

        res.status(200).json({
            success: true,
            data: product,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Trending Products
// ===============================
const getTrendingProducts = async (req, res) => {

    try {

        const products = await Product.find({
            isTrending: true,
            isActive: true,
        }).populate("category", "name");

        res.status(200).json({
            success: true,
            data: products,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ===============================
// Admin Products
// ===============================
const getAdminProducts = async (req, res) => {

    try {

        const products = await Product.find()
            .populate("category", "name")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: products.length,
            data: products,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ===============================
// Update Product
// ===============================
const updateProduct = async (req, res) => {

    try {

        const updateData = {
            ...req.body,
        };

        if (req.files && req.files.length > 0) {
            updateData.images = req.files.map(
                (file) => file.filename
            );
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Product Updated Successfully",
            data: product,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

// ===============================
// Delete Product
// ===============================
const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Product Deleted Successfully",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    createProduct,
    getProducts,
    getTrendingProducts,
    getAdminProducts,
    updateProduct,
    getSingleProduct,
    deleteProduct,
};