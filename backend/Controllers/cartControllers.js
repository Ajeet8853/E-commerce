const Cart = require("../Models/cartModels");

// ===============================
// Add To Cart
// ===============================

const addToCart = async (req, res) => {
    try {
        const { product } = req.body;

        const user = req.user.id;

        // Check if product already exists in cart
        const existingItem = await Cart.findOne({
            user,
            product,
        });

        if (existingItem) {
            existingItem.quantity += 1;

            await existingItem.save();

            return res.status(200).json({
                success: true,
                message: "Cart Updated",
                data: existingItem,
            });
        }

        // Add new item
        const cart = await Cart.create({
            user,
            product,
            quantity: 1,
        });

        res.status(201).json({
            success: true,
            message: "Product Added To Cart",
            data: cart,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


// ===============================
// Get Cart Items
// ===============================

const getCart = async (req, res) => {
    try {
        const user = req.user.id;

        const cart = await Cart.find({ user })
            .populate("product")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: cart,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


// ===============================
// Update Cart Quantity
// ===============================

const updateCart = async (req, res) => {
    try {
        const { quantity } = req.body;

        const cart = await Cart.findById(req.params.id);

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart Item Not Found",
            });
        }

        if (quantity <= 0) {
            await Cart.findByIdAndDelete(req.params.id);

            return res.status(200).json({
                success: true,
                message: "Product Removed From Cart",
            });
        }

        cart.quantity = quantity;

        await cart.save();

        res.status(200).json({
            success: true,
            message: "Cart Updated Successfully",
            data: cart,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// ===============================
// Remove Cart Item
// ===============================

const deleteCart = async (req, res) => {
    try {
        const cart = await Cart.findById(req.params.id);

        if (!cart) {
            return res.status(404).json({
                success: false,
                message: "Cart Item Not Found",
            });
        }

        await Cart.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Product Removed From Cart",
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

module.exports = {
    addToCart,
    getCart,
    updateCart,
    deleteCart,
};