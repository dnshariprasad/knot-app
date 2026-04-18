import express from "express";
import { noteController } from "../controllers/noteController.js";
import { authMiddleware } from "../../../middleware/authMiddleware.js";

const router = express.Router();

// All note routes require authentication
router.use(authMiddleware);

router.post("/", noteController.createNote);
router.get("/", noteController.getNotes);
router.get("/:id", noteController.getNote);
router.put("/:id", noteController.updateNote);
router.delete("/:id", noteController.deleteNote);
router.post("/:id/archive", noteController.archiveNote);
router.post("/:id/pin", noteController.togglePin);

export default router;
