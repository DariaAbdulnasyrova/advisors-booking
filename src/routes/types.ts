import { Request } from "express";
import { VisaType } from "../types/types";

export interface AvailabilityQuery {
  visaType: string;
  advisorId?: string;
  start?: string;
}

export interface RequestBookingInput {
  candidateName: string;
  visaType: VisaType;
  advisorId?: string;
  start?: string;
}

export type TypedRequestBody<T, Q> = Request<{}, {}, T, Q>;