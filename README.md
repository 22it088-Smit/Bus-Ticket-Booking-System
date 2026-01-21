Sleeper Bus Ticket Booking System

Route: Ahmedabad → Mumbai

 * Project Overview

This project is a web-based Sleeper Bus Ticket Booking System designed for a single bus operating between Ahmedabad and Mumbai, including multiple intermediate stations.

A unique feature of this system is the meal booking option during checkout and a mock AI/ML-based booking confirmation prediction that shows the probability of successful booking based on historical data.

This project is developed as part of the AI/ML Software Engineer Assignment.

* System Assumptions

Only one sleeper bus is available in the system.
The bus runs only on the Ahmedabad → Mumbai route.
The bus can have multiple intermediate stations.
Payment gateway integration is not included (mock booking only).

* Defined Features

The following are the core features of the system:

Seat Availability View
Displays all sleeper seats with real-time availability (Available / Booked).

Seat Booking
Allows users to select and book a sleeper seat.

Meal Booking Integration
Users can choose a meal (Veg / Non-Veg / Jain, etc.) during the booking process.

Intermediate Station Support
Users can select boarding and drop stations between Ahmedabad and Mumbai.

Booking Cancellation
Users can cancel a booking, and the seat becomes available again.

Booking History
Displays past bookings with seat and meal details.

AI/ML-Based Booking Confirmation Prediction (Mock)
Shows the probability (%) of booking confirmation based on historical data and predefined rules.


Test Cases
1. Functional Test Cases
Test Case	    Description	                               Expected Result
TC-01	       View seat list	                           All seats displayed correctly
TC-02	     Book available seat	                       Booking successful
TC-03	     Book already booked seat	                   Error message shown
TC-04	     Select meal during booking	                   Meal added to booking
TC-05	     Cancel booking	                               Seat becomes available
TC-06	     View booking history	                       Correct booking details shown

2. Edge Case Test Scenarios

Booking the last available seat
Cancelling a non-existing booking
Selecting invalid boarding or drop station
Attempting to book without selecting a seat
Multiple booking attempts for the same seat

3. UI/UX Validation Test Cases

Seat status should be clearly visible (Available / Booked)
Error messages should be clear and user-friendly
Meal selection step should be easy to understand
Booking confirmation screen should display:
      Seat number
      Meal selected
      Prediction percentage
      Booking status
      User can cancel ticket from homepage or after booking from that page

      


UI/UX Design Prototype

The UI/UX design for the booking flow was created using Figma.

Screens Designed:
Search & route selection screen
Seat selection screen
Meal selection screen
Booking confirmation screen
Cancel from confirmation page and also can cancel from home page

🔗 Figma Prototype Link:
(https://appeal-resist-31000497.figma.site/)