import { Response } from "express";

export function handleError(res: Response, e: any) {
  res.status(400).json({ error: e?.message || "Unknown error" });
}