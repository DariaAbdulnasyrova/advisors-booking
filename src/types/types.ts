import { MINUTE } from "../utils/constants";

export enum VisaType {
  A = "A",
  B = "B",
}

export enum BookingStatus {
  HOLD = "HOLD",
  CONFIRMED = "CONFIRMED",
  EXPIRED = "EXPIRED",
}

export interface AvailabilityWindowData {
  start: string;
  end: string;
}

export interface AvailabilityWindow extends AvailabilityWindowData {
  startMs: number;
  endMs: number;
}

export interface AdvisorData {
  id: string;
  name: string;
  availability: AvailabilityWindowData[];
}

export interface Advisor extends AdvisorData {
  availability: AvailabilityWindow[];
}

export const visaDurations: Record<VisaType, number> = {
  A: 30 * MINUTE,
  B: 60 * MINUTE,
};

export const bookingBuffers: Record<VisaType, number> = {
  A: 5 * MINUTE,
  B: 10 * MINUTE,
};

export interface WaitlistItem {
  candidateName: string;
  visaType: VisaType;
}

interface TimeSlot {
  advisorId: string;
  startMs: number;
  endMs: number;
  start: string;
  end: string;
  visaType: VisaType;
}

export interface Slot extends TimeSlot {
  advisorName: string;
}

export interface Booking extends TimeSlot {
  id: string;
  candidateName: string;
  status: BookingStatus;
  holdExpiresAt?: number;
}
