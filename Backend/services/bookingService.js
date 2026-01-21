// /services/bookingService.js

const Seat = require("../models/Seat");
const Booking = require("../models/Booking");


//  Fetch all seats

const getAllSeats = async () => {
  return await Seat.find();
};


// Book a seat

const bookSeat = async (seatNumber, meal) => {
  const seat = await Seat.findOne({ seatNumber });

  if (!seat) throw new Error("Seat not found");
  if (seat.isBooked) throw new Error("Seat already booked");

  seat.isBooked = true;
  await seat.save();

  const booking = await Booking.create({
    seatNumber,
    meal
  });

  return booking;
};

//  Cancel booking

const cancelBooking = async (seatNumber) => {
  const booking = await Booking.findOne({ seatNumber, status: "CONFIRMED" });
  if (!booking) throw new Error("Booking not found");

  booking.status = "CANCELLED";
  await booking.save();

  const seat = await Seat.findOne({ seatNumber });
  seat.isBooked = false;
  await seat.save();

  return booking;
};

module.exports = {
  getAllSeats,
  bookSeat,
  cancelBooking
};
