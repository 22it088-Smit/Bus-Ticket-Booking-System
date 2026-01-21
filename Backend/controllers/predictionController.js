const { predictBookingProbability } = require("../services/predictionService");
const { successResponse, errorResponse } = require("../utils/response");


//  POST /api/predict-booking
exports.predictBooking = (req, res) => {
  try {
    const probability = predictBookingProbability(req.body);

    return successResponse(
      res,
      200,
      "Booking prediction calculated successfully",
      {
        bookingConfirmationProbability: `${probability}%`
      }
    );
  } catch (error) {
    return errorResponse(res, 400, error.message);
  }
};
