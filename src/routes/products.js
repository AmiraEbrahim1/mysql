const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

// Create a product
router.post('/', async (req, res) => {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    if (!ProductName || Price === undefined) {
      return res.status(400).json({ error: 'ProductName and Price are required' });
    }

    const [result] = await pool.execute(
      `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)`,
      [ProductName, Price, StockQuantity ?? 0, SupplierID ?? null]
    );

    res.status(201).json({ ProductID: result.insertId, ProductName, Price, StockQuantity, SupplierID });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Retrieve all products
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Products');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Retrieve a product by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM Products WHERE ProductID = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a product
router.put('/:id', async (req, res) => {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    const [result] = await pool.execute(
      `UPDATE Products
       SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ?
       WHERE ProductID = ?`,
      [ProductName, Price, StockQuantity, SupplierID ?? null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product updated', ProductID: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a product
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM Products WHERE ProductID = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted', ProductID: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
