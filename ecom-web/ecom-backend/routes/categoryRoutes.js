const express = require("express");
const router = express.Router();
const { addCategory, getCategories } = require("../controller/categoryController");

// Routes
router.post("/", addCategory);     // Add new category
router.get("/", getCategories);    // Get all categories

module.exports = router;
