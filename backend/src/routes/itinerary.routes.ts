import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createItineraryItem,
  deleteItineraryItem,
  getItineraryItems,
  updateItineraryItem,
} from "../controllers/itinerary.controller";

const router = express.Router();
router.use(authenticate);

router.post("/:tripId", createItineraryItem);
router.get("/:tripId", getItineraryItems);
router.put("/:id", updateItineraryItem);
router.delete("/:id", deleteItineraryItem);

export default router;
