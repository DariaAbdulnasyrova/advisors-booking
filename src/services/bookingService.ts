import { v4 as uuid } from "uuid";
import { Booking, BookingStatus, Slot } from "../types/types";
import { getAvailableSlots } from "./availabilityService";
import { HOLD_TIME } from "../utils/constants";
import { RequestBookingInput } from "../routes/types";
import { addToWaitlist, assignWaitlist } from "./waitlistService";

export const bookings: Booking[] = [];

export function requestBooking({
  candidateName,
  visaType,
  advisorId,
  start,
}: RequestBookingInput) {
  const slot = getAvailableSlots(
    visaType,
    advisorId,
    start ? new Date(start) : undefined
  )[0];

  if (!slot) {
    addToWaitlist(candidateName, visaType);

    return { message: "Added to waitlist" };
  }

  return createHoldBooking(slot, candidateName);
}

export function createHoldBooking(slot: Slot, candidateName: string): Booking {
  const booking: Booking = {
    id: uuid(),
    ...slot,
    candidateName,
    status: BookingStatus.HOLD,
    holdExpiresAt: Date.now() + HOLD_TIME,
  };

  bookings.push(booking);

  setTimeout(() => {
    if (booking.status === BookingStatus.HOLD) {
      booking.status = BookingStatus.EXPIRED;
      delete booking.holdExpiresAt;

      console.log(`Hold expired for booking ${booking.id}`);

      assignWaitlist();
    }
  }, HOLD_TIME);

  return booking;
}

export function releaseExpiredHolds() {
  bookings.forEach((b) => {
    if (
      b.status === BookingStatus.HOLD &&
      b.holdExpiresAt &&
      b.holdExpiresAt <= Date.now()
    ) {
      b.status = BookingStatus.EXPIRED;
      delete b.holdExpiresAt;

      console.log(`Hold expired for booking ${b.id}`);
      assignWaitlist();
    }
  });
}

export function confirmBooking(bookingId: string) {
  const booking = bookings.find((b) => b.id === bookingId);

  if (!booking) {
    throw new Error("Booking not found");
  }

  if (booking.status !== BookingStatus.HOLD) {
    throw new Error("Booking not on hold");
  }

  booking.status = BookingStatus.CONFIRMED;
  delete booking.holdExpiresAt;

  return booking;
}
