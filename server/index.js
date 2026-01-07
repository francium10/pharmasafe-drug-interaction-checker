const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');

// Load environment variables (optional - app works without .env)
try {
  require('dotenv').config();
} catch (e) {
  // dotenv is optional
}

const drugRoutes = require('./routes/drugRoutes');
const interactionRoutes = require('./routes/interactionRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    success: false,
    error: 'Too many requests, please try again later.'
  }
});
app.use('/api', limiter);

// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  optionsSuccessStatus: 200
}));

// Body parser
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Logging
app.use(morgan('dev'));

// API Routes
app.use('/api/v1/drugs', drugRoutes);
app.use('/api/v1/interactions', interactionRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PharmaSafe API is running',
    timestamp: new Date().toISOString(),
    database: 'In-memory seed data (no MongoDB required)'
  });
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../client', 'build', 'index.html'));
  });
}

// Error handling middleware
app.use(errorHandler);

// Handle unhandled routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║         PharmaSafe Drug Interaction Checker           ║
╠═══════════════════════════════════════════════════════╣
║  ✓ Server running on port ${PORT}                        ║
║  ✓ API: http://localhost:${PORT}/api/v1                  ║
║  ✓ Database: In-memory (no MongoDB required)          ║
║  ✓ Ready to accept requests!                          ║
╚═══════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
