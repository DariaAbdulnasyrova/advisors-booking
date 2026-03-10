import { Advisor, AdvisorData } from "../types/types";

/**
 * NOTE: This is for homework/demo purposes only.
 * In production, availability data should come from a real database,
 * an API call, or another persistent storage mechanism.
 *
 * Possible production alternatives:
 * 1. PostgreSQL / MySQL / other relational database.
 * 2. External API providing advisor schedules.
 * 4. DB as source of truth + caching layer for quick slot calculation.
 */
export const advisorsJson: AdvisorData[] = [
  {
    id: "ia-001",
    name: "Sofia Andersson",
    availability: [
      { start: "2025-03-10T09:00:00Z", end: "2025-03-10T10:50:00Z" },
      { start: "2025-03-11T14:00:00Z", end: "2025-03-11T14:20:00Z" },
      { start: "2025-03-12T10:00:00Z", end: "2025-03-12T11:30:00Z" },
      { start: "2025-03-13T09:00:00Z", end: "2025-03-13T10:00:00Z" },
      { start: "2025-03-14T11:00:00Z", end: "2025-03-14T12:30:00Z" },
      { start: "2025-03-18T14:00:00Z", end: "2025-03-18T15:30:00Z" },
      { start: "2025-03-19T09:00:00Z", end: "2025-03-19T10:00:00Z" },
      { start: "2025-03-20T10:00:00Z", end: "2025-03-20T11:30:00Z" },
      { start: "2025-03-21T09:00:00Z", end: "2025-03-21T10:00:00Z" },
    ],
  },
  {
    id: "ia-002",
    name: "Rajan Patel",
    availability: [
      { start: "2025-03-10T09:00:00Z", end: "2025-03-10T09:30:00Z" },
      { start: "2025-03-10T09:33:00Z", end: "2025-03-10T11:30:00Z" },
      { start: "2025-03-11T14:00:00Z", end: "2025-03-11T15:00:00Z" },
      { start: "2025-03-12T09:00:00Z", end: "2025-03-12T10:00:00Z" },
      { start: "2025-03-13T09:00:00Z", end: "2025-03-13T10:30:00Z" },
      { start: "2025-03-14T11:00:00Z", end: "2025-03-14T12:00:00Z" },
      { start: "2025-03-17T09:00:00Z", end: "2025-03-17T10:30:00Z" },
      { start: "2025-03-18T14:00:00Z", end: "2025-03-18T14:25:00Z" },
      { start: "2025-03-19T09:00:00Z", end: "2025-03-19T10:30:00Z" },
      { start: "2025-03-20T11:00:00Z", end: "2025-03-20T12:00:00Z" },
      { start: "2025-03-21T09:00:00Z", end: "2025-03-21T10:00:00Z" },
    ],
  },
];

export const advisors: Advisor[] = advisorsJson.map((advisor) => ({
  ...advisor,
  availability: advisor.availability.map((window) => ({
    ...window,
    startMs: new Date(window.start).getTime(),
    endMs: new Date(window.end).getTime(),
  })),
}));
