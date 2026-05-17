const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  description: String,
  price: Number,
  image: String, // You can expand this later for file uploads
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
