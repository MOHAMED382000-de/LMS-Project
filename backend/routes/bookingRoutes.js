import express from "express";
import {
  createBooking,
  confirmPayment,
  getBookings,
  getStats,
} from "../controllers/bookingController.js";

const router = express.Router();

router.get("/stats", getStats);
router.get("/confirm-payment", confirmPayment);
router.get("/", getBookings);
router.post("/", createBooking);

export default router;
