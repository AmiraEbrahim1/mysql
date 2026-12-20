const express = require('express');

const productsRouter = require('./routes/products');
const suppliersRouter = require('./routes/suppliers');
const salesRouter = require('./routes/sales');
const schemaRouter = require('./routes/schema');
const seedRouter = require('./routes/seed');
const reportsRouter = require('./routes/reports');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Assessment 4 API is running' });
});

app.use('/api/products', productsRouter);
app.use('/api/suppliers', suppliersRouter);
app.use('/api/sales', salesRouter);
app.use('/api/schema', schemaRouter);
app.use('/api/seed', seedRouter);
app.use('/api/reports', reportsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized error handler (safety net for anything thrown outside try/catch)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
