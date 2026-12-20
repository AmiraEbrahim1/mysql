const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

// Insert the initial demo data described in the assignment:
// FreshFoods supplier, Milk/Bread/Eggs products, and one sale of Milk.
router.post('/initial-data', async (req, res) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [supplierResult] = await connection.execute(
      `INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)`,
      ['FreshFoods', '01001234567']
    );
    const supplierId = supplierResult.insertId;

    const products = [
      ['Milk', 15.0, 50],
      ['Bread', 10.0, 30],
      ['Eggs', 20.0, 40],
    ];

    const productIds = {};
    for (const [name, price, stock] of products) {
      const [productResult] = await connection.execute(
        `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)`,
        [name, price, stock, supplierId]
      );
      productIds[name] = productResult.insertId;
    }

    await connection.execute(
      `INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)`,
      [productIds['Milk'], 2, '2025-05-20']
    );

    await connection.commit();

    res.status(201).json({
      message: 'Initial data seeded successfully',
      supplierId,
      productIds,
    });
  } catch (err) {
    await connection.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    connection.release();
  }
});

// Update the price of 'Bread' to 25.00
router.patch('/update-bread-price', async (req, res) => {
  try {
    const [result] = await pool.execute(
      `UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'`
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Product 'Bread' not found" });
    }

    res.json({ message: "Price of 'Bread' updated to 25.00" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete the product 'Eggs'
router.delete('/delete-eggs', async (req, res) => {
  try {
    const [result] = await pool.execute(`DELETE FROM Products WHERE ProductName = 'Eggs'`);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Product 'Eggs' not found" });
    }

    res.json({ message: "Product 'Eggs' deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
