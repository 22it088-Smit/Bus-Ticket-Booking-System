// src/models/Meal.js

const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  name: String,
  price: Number
});

module.exports = mongoose.model("Meal", mealSchema);
