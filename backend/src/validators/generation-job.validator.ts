import { z } from "zod";

import { GenerationJobStatus } from "../types/generation-job.types.js";

export const createGenerationJobSchema = z.object({
  assignmentId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid assignment id"),
  jobId: z.string().trim().min(1, "Job id is required"),
  status: z.nativeEnum(GenerationJobStatus).default(GenerationJobStatus.QUEUED),
});

export const updateGenerationJobSchema = z.object({
  status: z.nativeEnum(GenerationJobStatus).optional(),
  startedAt: z.coerce.date().optional(),
  completedAt: z.coerce.date().optional(),
  error: z.string().trim().optional(),
});

export const generationJobIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid generation job id"),
});

export type CreateGenerationJobBody = z.infer<typeof createGenerationJobSchema>;
export type UpdateGenerationJobBody = z.infer<typeof updateGenerationJobSchema>;
