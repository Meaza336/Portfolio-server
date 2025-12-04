const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const contactRoutes = require('./routes/contact');

// Use routes
app.use('/api', contactRoutes);

// Basic routes
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Portfolio Backend API',
    version: '1.0.0',
    port: PORT,
    status: 'running',
    endpoints: {
      root: 'GET /',
      health: 'GET /api/health',
      contact: {
        info: 'GET /api/contact',
        submit: 'POST /api/contact'
      }
    },
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    service: 'portfolio-backend',
    port: PORT,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Simple 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    availableRoutes: ['/', '/api/health', '/api/contact']
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║     Portfolio Backend Server           ║
  ╠════════════════════════════════════════╣
  ║  🚀 Server running on port ${PORT}        ║
  ║  📧 Email: ${process.env.EMAIL_USER ? 'Configured' : 'Not configured'}           ║
  ║  🌐 URL: http://localhost:${PORT}          ║
  ╚════════════════════════════════════════╝
  `);
});

// Handle port errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use!`);
    console.error(`Try changing PORT in .env file to something else`);
    process.exit(1);
  }
});