import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  createNote,
  deleteNote,
  getNotes,
  updateNote,
} from "../controllers/note.controller";

const router = express.Router();
router.use(authenticate);

router.post("/:tripId", createNote);
router.get("/:tripId", getNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
