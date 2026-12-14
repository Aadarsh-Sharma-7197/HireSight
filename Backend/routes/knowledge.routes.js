import express from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import {
  ingestDocument,
  advanceTask,
  getTaskStatus,
  queryKnowledge,
  listDocuments,
  removeDocument,
} from "../controllers/knowledge.controller.js";

const router = express.Router();

router.use(protect);

router.post("/ingest", authorize("placement_officer", "admin"), ingestDocument);
router.post("/tasks/:taskId/advance", authorize("placement_officer", "admin"), advanceTask);
router.get("/tasks/:taskId", getTaskStatus);
router.post("/query", queryKnowledge);
router.get("/documents", authorize("placement_officer", "admin"), listDocuments);
router.delete("/documents/:id", authorize("placement_officer", "admin"), removeDocument);

export default router;
