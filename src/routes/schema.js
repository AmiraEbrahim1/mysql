const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

// Add a Category column to the Products table
router.post('/products/add-category-column', async (req, res) => {
  try {
    await pool.query('ALTER TABLE Products ADD COLUMN Category VARCHAR(255)');
    res.json({ message: 'Category column added to Products' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Remove the Category column
router.post('/products/remove-category-column', async (req, res) => {
  try {
    await pool.query('ALTER TABLE Products DROP COLUMN Category');
    res.json({ message: 'Category column removed from Products' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Change ContactNumber to VARCHAR(15)
router.post('/suppliers/contact-number-to-varchar15', async (req, res) => {
  try {
    await pool.query('ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)');
    res.json({ message: 'Suppliers.ContactNumber changed to VARCHAR(15)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a NOT NULL constraint to ProductName
router.post('/products/productname-not-null', async (req, res) => {
  try {
    await pool.query('ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL');
    res.json({ message: 'NOT NULL constraint added to Products.ProductName' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
