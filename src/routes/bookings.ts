import express from "express";
import {
  bookings,
  confirmBooking,
  requestBooking,
} from "../services/bookingService";
import { RequestBookingInput, TypedRequestBody } from "./types";
import { handleError } from "./utils";
import { VisaType } from "../types/types";
import { getWaitlist } from "../services/waitlistService";

const router = express.Router();

/**
 * GET /api/bookings - Returns all bookings
 *
 * Query parameters:
 * advisorId  (optional)  Advisor identifier
 *
 * Example request:
 * GET /api/bookings?advisorId=ia-001
 */
router.get("/", (req: TypedRequestBody<{}, { advisorId?: string }>, res) => {
  const { advisorId } = req.query;

  const data = advisorId
    ? bookings.filter((b) => b.advisorId === advisorId)
    : bookings;

  res.json(data);
});

/**
 * POST /api/bookings/request - Find available slot and put it on HOLD
 *
 * Body parameters:
 * candidateName  (required)  Candidate name
 * visaType       (required)  Visa type (A | B)
 * advisorId      (optional)  Advisor identifier
 * start          (optional)  ISO datetime for the desired slot
 *
 * Example request:
 * POST /api/bookings/request
 * Content-Type: application/json
 *
 * {
 *   "candidateName": "John Doe",
 *   "visaType": "A"
 * }
 *
 * Example request with specific slot:
 * POST /api/bookings/request
 * Content-Type: application/json
 *
 * {
 *   "candidateName": "John Doe",
 *   "visaType": "A",
 *   "advisorId": "ia-001",
 *   "start": "2025-03-10T09:30:00Z"
 * }
 */
router.post(
  "/request",
  (req: TypedRequestBody<RequestBookingInput, {}>, res) => {
    const { candidateName, visaType } = req.body;

    if (!candidateName) {
      return res.status(400).json({ error: "Missing candidateName" });
    }

    if (!visaType || !(visaType in VisaType)) {
      return res.status(400).json({ error: "Invalid or missing visaType" });
    }

    try {
      const booking = requestBooking(req.body);

      res.json(booking);
    } catch (e) {
      handleError(res, e);
    }
  }
);

/**
 * POST /api/bookings/confirm - Confirm a booking that is currently on HOLD
 *
 * Body parameters:
 * bookingId  (required)  Identifier of the booking to confirm
 *
 * Example request:
 * POST /api/bookings/confirm
 * Content-Type: application/json
 *
 * {
 *   "bookingId": "booking-123"
 * }
 */
router.post(
  "/confirm",
  (req: TypedRequestBody<{ bookingId: string }, {}>, res) => {
    const { bookingId } = req.body;

    if (!bookingId) {
      return res.status(400).json({ error: "Missing bookingId" });
    }

    try {
      const booking = confirmBooking(bookingId);

      res.json(booking);
    } catch (e) {
      handleError(res, e);
    }
  }
);

/**
 * GET /api/bookings/waitlist - Returns the current waitlist
 *
 * Example request:
 * GET /api/bookings/waitlist
 */
router.get("/waitlist", (_, res) => res.json(getWaitlist()));

export default router;
