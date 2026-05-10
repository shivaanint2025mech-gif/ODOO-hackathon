import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createSharedItinerary,
  deleteSharedItinerary,
  getSharedItinerary,
  getUserSharedItineraries,
  updateSharedItinerary,
} from "../controllers/shared.controller";

const router = express.Router();

router.get("/:slug", getSharedItinerary);
router.use(authenticate);

router.get("/", getUserSharedItineraries);
router.post("/:tripId", createSharedItinerary);
router.put("/:id", updateSharedItinerary);
router.delete("/:id", deleteSharedItinerary);

export default router;
