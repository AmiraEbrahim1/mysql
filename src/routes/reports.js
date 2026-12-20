const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

// Total quantity sold for each product (SQL aggregate function)
router.get('/total-quantity-sold', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON s.ProductID = p.ProductID
      GROUP BY p.ProductID, p.ProductName
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Product with the highest stock quantity
router.get('/highest-stock-product', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT * FROM Products
      ORDER BY StockQuantity DESC
      LIMIT 1
    `);
    res.json(rows[0] ?? null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Suppliers whose names start with 'F'
router.get('/suppliers-starting-with-f', async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'`);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Products that have never been sold
router.get('/products-never-sold', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON s.ProductID = p.ProductID
      WHERE s.SaleID IS NULL
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// All sales including product name, quantity sold, sale date (SQL JOIN)
router.get('/sales-details', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.ProductName, s.QuantitySold, s.SaleDate
      FROM Sales s
      JOIN Products p ON p.ProductID = s.ProductID
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
