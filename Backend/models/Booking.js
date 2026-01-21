// src/models/Booking.js

const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  seatNumber: String,
  meal: String,
  status: {
    type: String,
    enum: ["CONFIRMED", "CANCELLED"],
    default: "CONFIRMED"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Booking", bookingSchema);
