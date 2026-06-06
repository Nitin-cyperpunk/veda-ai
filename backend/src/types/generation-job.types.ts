import type { Types } from "mongoose";

export enum GenerationJobStatus {
  QUEUED = "queued",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed",
}

export interface IGenerationJob {
  assignmentId: Types.ObjectId;
  jobId: string;
  status: GenerationJobStatus;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateGenerationJobInput {
  assignmentId: string;
  jobId: string;
  status?: GenerationJobStatus;
}

export interface UpdateGenerationJobInput {
  status?: GenerationJobStatus;
  startedAt?: Date;
  completedAt?: Date;
  error?: string;
}

export interface GenerationJobResponse {
  id: string;
  assignmentId: string;
  jobId: string;
  status: GenerationJobStatus;
  startedAt?: string;
  completedAt?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
}
