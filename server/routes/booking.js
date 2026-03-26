const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const bookingController = require("../controller/user/bookingController");


// ================= booking =================

// Find nearby drivers
router.post("/find-ride", auth.verifyToken, bookingController.findRide);

// Book ride
router.post("/book-ride", auth.verifyToken, bookingController.bookRide);

// Driver accept/reject
router.post("/driver-action", auth.verifyToken, bookingController.driverAccptReject);

// Driver request list
router.get("/request-list", auth.verifyToken, bookingController.requestList);

// Update pickup location
router.post("/update-pickup", auth.verifyToken, bookingController.updatedPickupLocation);

// Booking history
router.get("/booking-history", auth.verifyToken, bookingController.bookingHistory);

// Booking detail
router.get("/booking-detail/:id", auth.verifyToken, bookingController.bookingDetail);

// Cancel ride
router.post("/cancel-ride", auth.verifyToken, bookingController.cancelRide);

module.exports = router;