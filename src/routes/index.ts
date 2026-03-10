import { Router } from "express";
import availabilityRoutes from "./availability";
import bookingRoutes from "./bookings";

const router = Router();

router.use("/availability", availabilityRoutes);
router.use("/bookings", bookingRoutes);

export default router;
