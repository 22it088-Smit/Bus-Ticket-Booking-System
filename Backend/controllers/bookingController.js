// /controllers/bookingController.js

const bookingService = require("../services/bookingService");
const { successResponse, errorResponse } = require("../utils/response");


//  GET /api/seats

exports.getSeats = async (req, res) => {
  try {
    const seats = await bookingService.getAllSeats();
    return successResponse(res, 200, "Seats fetched successfully", seats);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};


//  POST /api/book-seat
 
exports.bookSeat = async (req, res) => {
  try {
    const { seatNumber, meal } = req.body;
    const booking = await bookingService.bookSeat(seatNumber, meal);
    return successResponse(res, 201, "Seat booked successfully", booking);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
};


//  POST /api/cancel-booking
 
exports.cancelBooking = async (req, res) => {
  try {
    const { seatNumber } = req.body;
    const booking = await bookingService.cancelBooking(seatNumber);
    return successResponse(res, 200, "Booking cancelled successfully", booking);
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
};
