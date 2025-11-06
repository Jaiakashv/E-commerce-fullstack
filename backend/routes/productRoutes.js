import express from "express";
import Product from "../models/Product.js"; // ✅ Correct import path

const router = express.Router();

// 🟢 Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find(); // ✅ Works fine
    res.json(products);
  } catch (error) {
    console.error("❌ Error fetching products:", error.message);
    res.status(500).json({ message: error.message });
  }
});

// 🟢 Add new product
router.post("/", async (req, res) => {
  const { name, price, image } = req.body;
  try {
    const newProduct = new Product({ name, price, image }); // ✅ Product is defined
    await newProduct.save();
    res.status(201).json({
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("❌ Error adding product:", error.message);
    res.status(400).json({ message: error.message });
  }
});

export default router;
