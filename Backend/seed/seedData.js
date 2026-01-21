// /seed/seedData.js

require("dotenv").config();
const mongoose = require("mongoose");

const Seat = require("../models/Seat");
const Meal = require("../models/Meal");
const Station = require("../models/Station");

const connectDB = require("../config/db");

const seedData = async () => {
  try {
    await connectDB();

    // Clear old data
    await Seat.deleteMany();
    await Meal.deleteMany();
    await Station.deleteMany();

    // Seed Seats (Sleeper Bus: S1 - S10)
    const seats = [];
    for (let i = 1; i <= 10; i++) {
      seats.push({ seatNumber: `S${i}` });
    }
    await Seat.insertMany(seats);

    // Seed Meals
    await Meal.insertMany([
      { name: "Veg Thali", price: 150 },
      { name: "Non-Veg Thali", price: 200 },
      { name: "Jain Meal", price: 180 }
    ]);

    // Seed Stations
    await Station.insertMany([
      { name: "Ahmedabad" },
      { name: "Vadodara" },
      { name: "Surat" },
      { name: "Vapi" },
      { name: "Mumbai" }
    ]);

    console.log("Seed data inserted successfully");
    process.exit();
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();
