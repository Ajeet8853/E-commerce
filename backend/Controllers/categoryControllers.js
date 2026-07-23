const Category = require("../models/categoryModels");

// ===============================
// Create Category
// ===============================
const createCategory = async (req, res) => {
    try {
        const { name, slug, isActive } = req.body;

        const category = await Category.create({
            name,
            slug,
            isActive,
            image: req.file ? req.file.filename : "",
        });

        res.status(201).json({
            success: true,
            message: "Category Created Successfully",
            data: category,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Get Active Categories (Public)
// ===============================
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find({ isActive: true }).sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            data: categories,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Get All Categories (Admin)
// ===============================
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            count: categories.length,
            data: categories,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Update Category
// ===============================
const updateCategory = async (req, res) => {
    try {
        const updateData = {
            ...req.body,
        };

        if (req.file) {
            updateData.image = req.file.filename;
        }

        const category = await Category.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Category Updated Successfully",
            data: category,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Delete Category
// ===============================
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Category Deleted Successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createCategory,
    getCategories,
    getAllCategories,
    updateCategory,
    deleteCategory,
};