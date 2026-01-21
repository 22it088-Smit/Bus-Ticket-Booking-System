Booking Confirmation Prediction – Sleeper Bus Ticket Booking System

1. Problem Statement

The goal of this feature is to predict the probability (in percentage) that a bus ticket booking will be successfully confirmed for the Sleeper Bus Ticket Booking System operating between Ahmedabad → Mumbai.

2. Prediction Objective

Predict the likelihood of booking confirmation
Output should be a percentage value (0–100%)
Prediction is based on historical booking patterns
This prediction can help:
   Improve user trust
   Optimize seat allocation
   Support future AI-based decision making

3. Prediction Approach
 
 Key Factors Considered:

| Feature                      | Description                         |
| ---------------------------- | ----------------------------------- |
| Seat Availability            | Number of seats currently available |
| Booking Time                 | Time of booking (Early / Late)      |
| Day Type                     | Weekday or Weekend                  |
| Meal Selected                | Whether meal is included or not     |
| Historical Confirmation Rate | Past booking success patterns       |

4. Mock Training Dataset

    | Booking ID | Seats Available | Day Type | Meal Selected | Booking Time | Confirmed |
| ---------- | --------------- | -------- | ------------- | ------------ | --------- |
| B001       | 15              | Weekday  | Yes           | Early        | Yes       |
| B002       | 2               | Weekend  | Yes           | Late         | No        |
| B003       | 8               | Weekend  | No            | Early        | Yes       |
| B004       | 1               | Weekday  | No            | Late         | No        |
| B005       | 10              | Weekday  | Yes           | Early        | Yes       |

 * Observations:

Higher seat availability increases confirmation probability
Early bookings have higher success rate
Meal selection slightly improves confirmation chances
Weekend bookings show higher demand and lower availability

5.Current Implementation

Rule-Based Probability Model
No external ML libraries required
Lightweight and fast

6. Prediction Logic (Mock)
    Base probability= 50%

 * Rule Adjustments:
   | Condition     | Impact |
   | ------------- | ------ |
   | Seats > 10    | +20%   |
   | Seats 5–10    | +10%   |
   | Seats < 5     | -20%   |
   | Early Booking | +10%   |
   | Weekend       | -10%   |
   | Meal Selected | +5%    |

 *Final Prediction Formula:
    Final Probability = Base Probability + Sum of Feature Weights

7. Sample Prediction Output
   * Input Scenario

    Seats Available: 8
    Day Type: Weekend
    Booking Time: Early
    Meal Selected: Yes

    *calculation:
    Base Probability = 50%
    Seats (8) = +10%
    Early Booking = +10%
    Weekend = -10%
    Meal Selected = +5%
    Final Probability = 65%

   *Final Prediction Output:
   Booking Confirmation Probability: 65%

### Hard Constraints
If seatsAvailable = 0, booking confirmation probability is set to 0%,
as booking is impossible regardless of other factors.

### Cancellation Rate
A fixed cancellation rate of 15% is applied to simulate real-world
post-booking cancellations based on historical data.

Final Probability = Predicted Probability × (1 − Cancellation Rate)
