import { Booking, BookingStatus } from "../types/types";

export function toISO(ms: number) {
  return new Date(ms).toISOString();
}

export function isActiveBooking(booking: Booking) {
  return (
    booking.status === BookingStatus.CONFIRMED ||
    booking.status === BookingStatus.HOLD
  );
}
