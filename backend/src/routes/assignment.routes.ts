import { Router } from "express";
import multer from "multer";
import path from "path";

import { assignmentController } from "../controllers/assignment.controller.js";
import {
  assignmentIdSchema,
  createAssignmentSchema,
  validateBody,
  validateParams,
} from "../middleware/validate.js";

const upload = multer({
  dest: path.resolve("uploads"),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const router = Router();

router.get("/", assignmentController.getAll);
router.get("/stats", assignmentController.getStats);
router.get(
  "/:id/job-status",
  validateParams(assignmentIdSchema),
  assignmentController.getJobStatus,
);
router.get(
  "/:id",
  validateParams(assignmentIdSchema),
  assignmentController.getById,
);
router.post(
  "/",
  upload.single("file"),
  validateBody(createAssignmentSchema),
  assignmentController.create,
);
router.post(
  "/:id/generate",
  validateParams(assignmentIdSchema),
  assignmentController.generate,
);

export default router;
