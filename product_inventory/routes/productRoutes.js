const express = require("express");
const router = express.Router();
const Product = require("../models/product");
// POST /products — Add new product
router.post("/", async (req, res) => {
try {
const { name, sku, price, stockQuantity, category } =
req.body;
// Manual validation
if (!name || !sku || !price || stockQuantity === undefined) {
	return res.status(400).json({ error: "Missing required fields" });
}
// Create product in DB
const newProduct = await Product.create({
name,
sku,
price,
stockQuantity,
category,
});
return res.status(201).json({
message: "Product added successfully",
product: newProduct,
});
} catch (error) {
if (error.code === 11000) {
return res.status(409).json({ error: "SKU must be unique" });
}
return res.status(400).json({ error: error.message });
}
});
module.exports = router;