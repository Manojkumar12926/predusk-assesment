require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const corsConfig = require('./config/cors');

const profileRoutes = require('./routes/profile.routes');
const searchRoutes = require('./routes/search.routes');
const healthRoutes = require('./routes/health.routes');

const app = express();

// DB
connectDB();

// Middleware
app.use(express.json());
app.use(corsConfig);

// Routes
app.use('/profile', profileRoutes);
app.use('/search', searchRoutes);
app.use('/health', healthRoutes);

module.exports = app;
