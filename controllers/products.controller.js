const Product = require("../models/products.model.js");

exports.getProducts = (req, res) => {
    Product.getAll((err, results) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });
        res.json(results);
    });
};

exports.getProductById = (req, res) => {
    const { id } = req.params;

    Product.getById(id, (err, results) => {
        if (err) return res.status(500).json({ message: "Database error" });

        if (results.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(results[0]);
    });
};

exports.createProduct = (req, res) => {
    const data = req.body;

    Product.create(data, (err, result) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });

        res.status(201).json({ message: "Product created", id: result.insertId });
    });
};

exports.updateProduct = (req, res) => {
    const { id } = req.params;
    const data = req.body;

    Product.update(id, data, (err) => {
        if (err) return res.status(500).json({ message: "Database error" });

        res.json({ message: "Product updated" });
    });
};

exports.deleteProduct = (req, res) => {
    const { id } = req.params;

    Product.delete(id, (err) => {
        if (err) return res.status(500).json({ message: "Database error" });

        res.json({ message: "Product deleted" });
    });
};
