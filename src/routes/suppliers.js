const express = require('express');
const { pool } = require('../config/db');

const router = express.Router();

// Create a supplier
router.post('/', async (req, res) => {
  try {
    const { SupplierName, ContactNumber } = req.body;

    if (!SupplierName) {
      return res.status(400).json({ error: 'SupplierName is required' });
    }

    const [result] = await pool.execute(
      `INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)`,
      [SupplierName, ContactNumber ?? null]
    );

    res.status(201).json({ SupplierID: result.insertId, SupplierName, ContactNumber });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Retrieve all suppliers
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Suppliers');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update supplier information
router.put('/:id', async (req, res) => {
  try {
    const { SupplierName, ContactNumber } = req.body;

    const [result] = await pool.execute(
      `UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?`,
      [SupplierName, ContactNumber, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }

    res.json({ message: 'Supplier updated', SupplierID: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a supplier
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM Suppliers WHERE SupplierID = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Supplier not found' });
    }

    res.json({ message: 'Supplier deleted', SupplierID: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
