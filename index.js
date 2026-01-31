// index.js
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());

// Import routes
const todoRoutes = require('./routes/todo.routes');
const userRoutes = require('./routes/user.routes');
const vehicleRoutes = require('./routes/vehicle.routes');
// const tripRoutes = require('./routes/trip.routes'); // Uncomment when trip module is ready

// Root route for testing
app.get('/', (req, res) => {
  res.send('Fleet Management Backend Running!');
});

// Register routes
app.use('/todos', todoRoutes);
app.use('/users', userRoutes);
app.use('/vehicles', vehicleRoutes);
// app.use('/trips', tripRoutes); // Uncomment when trip module is ready

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
