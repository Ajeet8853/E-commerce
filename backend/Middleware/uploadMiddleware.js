const multer = require("multer");
const path = require("path");

// Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {

        if (req.baseUrl.includes("banner")) {
            cb(null, "uploads/banners");
        } else if (req.baseUrl.includes("product")) {
            cb(null, "uploads/products");
        } else if (req.baseUrl.includes("categories")) {
            cb(null, "uploads/categories");
        } else {
            cb(null, "uploads");
        }

    },

    filename: (req, file, cb) => {

        cb(
            null,
            Date.now() + "-" + Math.round(Math.random() * 1000) + path.extname(file.originalname)
        );

    },
});

// Image Filter
const fileFilter = (req, file, cb) => {

    const allowed = /jpg|jpeg|png|webp/;

    const isValid = allowed.test(
        path.extname(file.originalname).toLowerCase()
    );

    if (isValid) {
        cb(null, true);
    } else {
        cb(new Error("Only Images Allowed"));
    }

};

const upload = multer({
    storage,
    limits: {
        fileSize: 2 * 1024 * 1024,
    },
    fileFilter,
});

module.exports = upload;