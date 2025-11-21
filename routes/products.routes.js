const express = require("express");
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/products.controller.js");

const { authBearer } = require("../middlewares/auth.middleware.js");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

// Protected routes
router.post("/", authBearer, createProduct);
router.put("/:id", authBearer, updateProduct);
router.delete("/:id", authBearer, deleteProduct);

module.exports = router;
