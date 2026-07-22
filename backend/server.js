const mongoose = require('mongoose');
require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Route Imports
const authRoutes = require('./Routers/authRoutes');
const userRoutes = require('./Routers/userRoutes');
const productRoutes = require('./Routers/productRoutes');
const orderRoutes = require('./Routers/orderRoutes');
const adminRoutes = require('./Routers/adminRoutes');

const app = express();  

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Custom Error Handling Middleware
app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
});

app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
});

mongoose
.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB successfully');
})
.catch(
    (error) => {
        console.error("\n=======================================================");
        console.error("❌ CRITICAL ERROR: MONGODB CONNECTION FAILED");
        console.error("It looks like your IP is not whitelisted in MongoDB Atlas.");
        console.error("Please log into MongoDB Atlas -> Network Access -> Add IP Address -> 0.0.0.0/0");
        console.error("=======================================================\n");
        console.error(error.message);
    }
);
