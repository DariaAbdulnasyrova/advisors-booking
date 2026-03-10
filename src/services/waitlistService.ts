import { VisaType, WaitlistItem } from "../types/types";
import { getAvailableSlots } from "./availabilityService";
import { createHoldBooking } from "./bookingService";

export const waitlist: WaitlistItem[] = [];

export function assignWaitlist() {
  if (waitlist.length === 0) {
    return;
  }

  for (let i = 0; i < waitlist.length; i++) {
    const candidate = waitlist[i];
    const slots = getAvailableSlots(candidate.visaType);

    if (slots.length) {
      const slot = slots[0];

      console.log(
        `Assigning waitlist candidate ${candidate.candidateName} to slot ${slot.start} with advisor ${slot.advisorId}`
      );

      createHoldBooking(slot, candidate.candidateName);

      waitlist.splice(i, 1);
      i--;
    }
  }
}

export function addToWaitlist(candidateName: string, visaType: VisaType) {
  waitlist.push({ candidateName, visaType });
}

export function getWaitlist() {
  return waitlist;
}
