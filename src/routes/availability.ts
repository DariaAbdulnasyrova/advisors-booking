import express from "express";
import { getAvailableSlots } from "../services/availabilityService";
import { VisaType } from "../types/types";
import { AvailabilityQuery, TypedRequestBody } from "./types";
import { handleError } from "./utils";

const router = express.Router();

/**
 * GET /api/availability - Returns all available booking slots.
 *
 * Query parameters:
 * visaType   (required)  Visa type (A | B)
 * advisorId  (optional)  Advisor identifier
 * start      (optional)  ISO date to filter slots starting from this time
 *
 * Example request:
 * GET /api/availability?visaType=A&advisorId=ia-001&start=2025-03-10T09:00:00Z
 */
router.get("/", (req: TypedRequestBody<{}, AvailabilityQuery>, res) => {
  const { visaType, advisorId, start } = req.query;

  if (!visaType || !(visaType in VisaType)) {
    return res.status(400).json({ error: "Invalid or missing visaType" });
  }

  const startDate = start ? new Date(start) : undefined;

  if (startDate && isNaN(startDate.getTime())) {
    return res.status(400).json({ error: "Invalid start date" });
  }

  try {
    const slots = getAvailableSlots(visaType as VisaType, advisorId, startDate);

    res.json(slots);
  } catch (e: any) {
    handleError(res, e);
  }
});

export default router;
