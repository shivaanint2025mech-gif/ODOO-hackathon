import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createBudgetItem,
  deleteBudgetItem,
  getBudgetItems,
  updateBudgetItem,
} from "../controllers/budget.controller";

const router = express.Router();
router.use(authenticate);

router.post("/:tripId", createBudgetItem);
router.get("/:tripId", getBudgetItems);
router.put("/:id", updateBudgetItem);
router.delete("/:id", deleteBudgetItem);

export default router;
