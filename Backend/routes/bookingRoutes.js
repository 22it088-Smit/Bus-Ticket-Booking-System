// /routes/bookingRoutes.js

const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookingController");
const predictionController = require("../controllers/predictionController");

// Mandatory APIs
router.get("/seats", controller.getSeats);
router.post("/book-seat", controller.bookSeat);
router.post("/cancel-booking", controller.cancelBooking);
router.post("/predict-booking", predictionController.predictBooking);


module.exports = router;
