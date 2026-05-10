import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createPackingItem,
  deletePackingItem,
  getPackingItems,
  updatePackingItem,
} from "../controllers/packing.controller";

const router = express.Router();
router.use(authenticate);

router.post("/:tripId", createPackingItem);
router.get("/:tripId", getPackingItems);
router.put("/:id", updatePackingItem);
router.delete("/:id", deletePackingItem);

export default router;
