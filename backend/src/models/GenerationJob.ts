import { Schema, model, type Document, type HydratedDocument, type Types } from "mongoose";

import {
  GenerationJobStatus,
  type IGenerationJob,
} from "../types/generation-job.types.js";

export interface IGenerationJobDocument extends IGenerationJob, Document {
  _id: Types.ObjectId;
}

const generationJobSchema = new Schema<IGenerationJobDocument>(
  {
    assignmentId: {
      type: Schema.Types.ObjectId,
      ref: "Assignment",
      required: true,
      index: true,
    },
    jobId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(GenerationJobStatus),
      default: GenerationJobStatus.QUEUED,
      index: true,
    },
    startedAt: { type: Date },
    completedAt: { type: Date },
    error: { type: String, trim: true },
  },
  {
    timestamps: true,
    collection: "generation_jobs",
  },
);

// Tracks queue lifecycle per assignment and supports idempotent job lookup.
generationJobSchema.index({ assignmentId: 1, createdAt: -1 });
generationJobSchema.index({ jobId: 1 }, { unique: true });
generationJobSchema.index({ status: 1, updatedAt: -1 });

export type GenerationJobDocument = HydratedDocument<IGenerationJobDocument>;

export const GenerationJob = model<IGenerationJobDocument>(
  "GenerationJob",
  generationJobSchema,
);
