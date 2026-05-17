// const express = require('express');
// const router = express.Router();
// const { addProduct, getProducts } = require('../controller/productController');

// // Routes
// router.post('/', addProduct);          // POST /api/products
// router.get('/', getProducts);         // GET /api/products or /api/products?category=sarees

// module.exports = router;


const express = require('express');
const router = express.Router();
const multer = require('multer');
const { addProduct, getProducts } = require('../controller/productController');

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // store in /uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); 
  }
});

const upload = multer({ storage });

// Routes
router.post('/', upload.single('image'), addProduct);  // ✅ now handles file
router.get('/', getProducts);

module.exports = router;
