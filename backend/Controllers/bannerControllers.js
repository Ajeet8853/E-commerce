const Banner = require("../models/Banner");

// ===============================
// Create Banner
// ===============================
const createBanner = async (req, res) => {
    try {

        const {
            title,
            subtitle,
            discount,
            buttonText,
            buttonLink,
            isActive,
        } = req.body;

        const banner = await Banner.create({
            title,
            subtitle,
            discount,
            buttonText,
            buttonLink,
            isActive,
            image: req.file ? req.file.filename : "",
        });

        res.status(201).json({
            success: true,
            message: "Banner Created Successfully",
            data: banner,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Get Active Banner (Home Page)
// ===============================
const getBanner = async (req, res) => {
    try {

        const banner = await Banner.find({ isActive: true });

        res.status(200).json({
            success: true,
            data: banner,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Get All Banner (Admin)
// ===============================
const getAllBanner = async (req, res) => {
    try {

        const banners = await Banner.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: banners.length,
            data: banners,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Update Banner
// ===============================
const updateBanner = async (req, res) => {
    try {

        const updateData = {
            ...req.body,
        };

        if (req.file) {
            updateData.image = req.file.filename;
        }

        const banner = await Banner.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!banner) {
            return res.status(404).json({
                success: false,
                message: "Banner Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Banner Updated Successfully",
            data: banner,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Delete Banner
// ===============================
const deleteBanner = async (req, res) => {
    try {

        const banner = await Banner.findByIdAndDelete(req.params.id);

        if (!banner) {
            return res.status(404).json({
                success: false,
                message: "Banner Not Found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Banner Deleted Successfully",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

module.exports = {
    createBanner,
    getBanner,
    getAllBanner,
    updateBanner,
    deleteBanner,
};