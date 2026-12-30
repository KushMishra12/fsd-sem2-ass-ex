// Assignment 5: Student Records REST API with MongoDB (Mongoose)
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('dotenv').config(); // Fallback to root .env if present

const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5005;

// Middleware
app.use(express.json());

// Root overview route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Assignment 5: Student Records REST API with MongoDB',
    routes: {
      create: 'POST /students',
      list: 'GET /students (supports ?minAge=20)',
      getById: 'GET /students/:id',
      update: 'PUT /students/:id',
      delete: 'DELETE /students/:id',
    },
  });
});

// Student routes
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

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Assignment 5 Student REST API running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
