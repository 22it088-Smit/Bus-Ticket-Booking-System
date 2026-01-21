
//  Mock AI/ML prediction logic
//  Includes hard constraints and cancellation rate

const CANCELLATION_RATE = 0.15; // 15%

const predictBookingProbability = ({
  seatsAvailable,
  dayType,
  bookingTime,
  mealSelected
}) => {

  // 🚨 HARD CONSTRAINT
  if (seatsAvailable === 0) {
    return 0;
  }

  let probability = 50; // Base probability

  // Seat availability impact
  if (seatsAvailable > 10) probability += 20;
  else if (seatsAvailable >= 5) probability += 10;
  else probability -= 20;

  // Booking time impact
  if (bookingTime === "Early") probability += 10;
  else probability -= 5;

  // Day type impact
  if (dayType === "Weekend") probability -= 10;

  // Meal selection impact
  if (mealSelected === true) probability += 5;

  // Clamp before cancellation
  probability = Math.max(0, Math.min(100, probability));

  // Apply cancellation rate
  probability = probability * (1 - CANCELLATION_RATE);

  // Final clamp
  probability = Math.round(Math.max(0, Math.min(100, probability)));

  return probability;
};

module.exports = {
  predictBookingProbability
};
