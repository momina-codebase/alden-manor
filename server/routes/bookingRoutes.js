
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import asyncHandler from "../middleware/asyncHandler.js";

import {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
  deleteBooking,
  checkAvailability,
} from "../controllers/bookingController.js";

const router = express.Router();

// Public endpoints
router.get("/availability", asyncHandler(checkAvailability));
router.route("/").post(asyncHandler(createBooking));

// Protected admin endpoints
router.route("/").get(protect, asyncHandler(getBookings));

router
  .route("/:id")
  .get(protect, asyncHandler(getBookingById))
  .put(protect, asyncHandler(updateBookingStatus))
  .delete(protect, asyncHandler(deleteBooking));

export default router;
