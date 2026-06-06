import type { NextFunction, Request, Response } from "express";

import { getAssessmentJobStatus } from "../queues/assessment.queue.js";
import { assignmentService } from "../services/assignment.service.js";
import { NotFoundError, ValidationError } from "../utils/errors.js";
import { sendSuccess } from "../utils/response.js";

export class AssignmentController {
  getAll = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const assignments = await assignmentService.findAll();
      sendSuccess(res, assignments, "Assignments fetched successfully");
    } catch (error) {
      next(error);
    }
  };

  getStats = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const stats = await assignmentService.getStats();
      sendSuccess(res, stats, "Assignment stats fetched successfully");
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const assignment = await assignmentService.findById(id);

      if (!assignment) {
        throw new NotFoundError("Assignment not found");
      }

      sendSuccess(res, assignment, "Assignment fetched successfully");
    } catch (error) {
      next(error);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { assignment, queue } = await assignmentService.createAndQueue(
        req.body,
      );

      sendSuccess(
        res,
        {
          ...assignment,
          jobId: queue.jobId,
          generationStatus: "queued",
        },
        "Assignment created and generation queued",
        201,
      );
    } catch (error) {
      next(error);
    }
  };

  generate = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const assignment = await assignmentService.findById(id);

      if (!assignment) {
        throw new NotFoundError("Assignment not found");
      }

      if (assignment.status === "processing") {
        throw new ValidationError("Assessment generation is already in progress");
      }

      const queue = await assignmentService.queueGeneration(id, {
        replaceExisting: true,
      });

      sendSuccess(
        res,
        {
          assignmentId: id,
          jobId: queue.jobId,
          generationStatus: "queued",
        },
        "Assessment generation queued successfully",
        202,
      );
    } catch (error) {
      next(error);
    }
  };

  getJobStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params as { id: string };
      const assignment = await assignmentService.findById(id);

      if (!assignment) {
        throw new NotFoundError("Assignment not found");
      }

      const jobStatus = await getAssessmentJobStatus(id);

      sendSuccess(
        res,
        {
          assignmentId: id,
          assignmentStatus: assignment.status,
          job: jobStatus,
        },
        "Assessment job status fetched successfully",
      );
    } catch (error) {
      next(error);
    }
  };
}

export const assignmentController = new AssignmentController();
