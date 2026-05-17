const Product = require('../models/Product');

exports.addProduct = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    console.log("REQ FILE:", req.file);

    const { name, category, description, price } = req.body;

    const product = new Product({
      name,
      category,
      description,
      price: Number(price), // ✅ cast to number
      image: req.file ? req.file.filename : null,
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error("❌ Error adding product:", error);
    res.status(500).json({ error: error.message });
  }
};


// Get all products or by category
exports.getProducts = async (req, res) => {
  try {
    const { category } = req.query;
    const products = category
      ? await Product.find({ category })
      : await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};
