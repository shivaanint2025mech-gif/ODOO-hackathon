import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createTrip,
  deleteTrip,
  getTrip,
  getTrips,
  updateTrip,
} from "../controllers/trip.controller";

const router = express.Router();
router.use(authenticate);

router.post("/", createTrip);
router.get("/", getTrips);
router.get("/:id", getTrip);
router.put("/:id", updateTrip);
router.delete("/:id", deleteTrip);

export default router;
