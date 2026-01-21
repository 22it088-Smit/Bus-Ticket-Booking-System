// /app.js

const express = require("express");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// Middleware to parse JSON
app.use(express.json());

// API routes
app.use("/api", bookingRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Sleeper Bus Booking API is running");
});

module.exports = app;
