import { advisors } from "../data/advisors";
import { bookings, releaseExpiredHolds } from "./bookingService";
import {
  VisaType,
  visaDurations,
  bookingBuffers,
  Slot,
  Advisor,
} from "../types/types";
import { isActiveBooking, toISO } from "../utils/utils";

export function getAvailableSlots(
  visaType: VisaType,
  advisorId?: string,
  start?: Date
): Slot[] {
  releaseExpiredHolds();

  const duration = visaDurations[visaType];
  const buffer = bookingBuffers[visaType];

  const slots: Slot[] = [];

  for (const advisor of advisors) {
    // Filtered by adviser id if provided
    if (advisorId && advisor.id !== advisorId) continue;

    for (const window of advisor.availability) {
      const windowStart = window.startMs;
      const windowEnd = window.endMs;

      let slotStart = start ? Math.max(windowStart, start.getTime()) : windowStart;

      const advisorBookings = getAdvisorBookings(
        advisor.id,
        windowStart,
        windowEnd
      );

      let bookingIndex = 0;

      while (slotStart + duration <= windowEnd) {
        const booking = advisorBookings[bookingIndex];

        // If no more bookings -> fill remaining window
        if (!booking) {
          slots.push(createSlot(advisor, slotStart, duration, visaType));
          slotStart += duration + buffer;
          continue;
        }

        // Booking already finished before slot start -> move to next
        if (booking.endMs <= slotStart) {
          bookingIndex++;
          continue;
        }

        // Overlap with booking -> jump after it
        if (slotStart + duration + buffer > booking.startMs) {
          slotStart = booking.endMs + bookingBuffers[booking.visaType];
          bookingIndex++;
          continue;
        }

        // Slot fits before next booking
        slots.push(createSlot(advisor, slotStart, duration, visaType));

        slotStart += duration + buffer;
      }
    }
  }

  return slots;
}

function createSlot(
  advisor: Advisor,
  startMs: number,
  durationMs: number,
  visaType: VisaType
): Slot {
  const endMs = startMs + durationMs;

  return {
    advisorId: advisor.id,
    advisorName: advisor.name,
    startMs,
    endMs,
    start: toISO(startMs),
    end: toISO(endMs),
    visaType,
  };
}

function getAdvisorBookings(
  advisorId: string,
  windowStart: number,
  windowEnd: number
) {
  return bookings
    .filter(
      (b) =>
        b.advisorId === advisorId &&
        isActiveBooking(b) &&
        b.endMs > windowStart &&
        b.startMs < windowEnd
    )
    .sort((a, b) => a.startMs - b.startMs);
}
