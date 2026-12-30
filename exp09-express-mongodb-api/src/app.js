const express = require('express');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check / API info
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Student REST API (Express + MongoDB)',
    endpoints: {
      create: 'POST /students',
      readAll: 'GET /students',
      update: 'PUT /students/:id',
      delete: 'DELETE /students/:id',
    },
  });
});

// Routes
app.use('/students', studentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

module.exports = app;
