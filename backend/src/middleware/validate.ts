import type { NextFunction, Request, Response } from "express";
import type { z } from "zod";

import { ValidationError } from "../utils/errors.js";

export {
  assignmentIdSchema,
  createAssignmentSchema,
  generatedPaperSchema,
  updateAssignmentStatusSchema,
} from "../validators/assignment.validator.js";

export {
  createGenerationJobSchema,
  generationJobIdSchema,
  updateGenerationJobSchema,
} from "../validators/generation-job.validator.js";

export {
  createUserSchema,
  updateUserSchema,
  userIdSchema,
} from "../validators/user.validator.js";

export function validateBody<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join(", ");

      next(new ValidationError(message));
      return;
    }

    req.body = result.data;
    next();
  };
}

export function validateParams<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const message = result.error.issues
        .map((issue) => issue.message)
        .join(", ");

      next(new ValidationError(message));
      return;
    }

    req.params = result.data as Request["params"];
    next();
  };
}
