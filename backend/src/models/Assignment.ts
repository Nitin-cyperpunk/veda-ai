import { Schema, model, type Document, type HydratedDocument, type Types } from "mongoose";

import {
  AssignmentStatus,
  DifficultyLevel,
  QUESTION_TYPES,
  type GeneratedPaper,
  type IAssignment,
} from "../types/assignment.types.js";

export interface IAssignmentDocument extends IAssignment, Document {
  _id: Types.ObjectId;
}

const generatedQuestionSchema = new Schema(
  {
    text: { type: String, required: true, trim: true },
    difficulty: {
      type: String,
      enum: Object.values(DifficultyLevel),
      required: true,
    },
    marks: { type: Number, required: true, min: 1 },
    answer: { type: String, trim: true },
  },
  { _id: false },
);

const generatedSectionSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    instruction: { type: String, default: "", trim: true },
    questions: {
      type: [generatedQuestionSchema],
      default: [],
    },
  },
  { _id: false },
);

const generatedPaperSchema = new Schema<GeneratedPaper>(
  {
    sections: {
      type: [generatedSectionSchema],
      default: [],
    },
  },
  { _id: false },
);

const assignmentSchema = new Schema<IAssignmentDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    schoolName: { type: String, required: true, trim: true, maxlength: 200 },
    schoolAddress: { type: String, required: true, trim: true, maxlength: 500 },
    className: { type: String, required: true, trim: true, maxlength: 50 },
    subject: { type: String, required: true, trim: true, maxlength: 100 },
    dueDate: { type: Date, required: true },
    duration: { type: Number, required: true, min: 1 },
    totalMarks: { type: Number, required: true, min: 1 },
    questionCount: { type: Number, required: true, min: 1 },
    questionTypes: {
      type: [String],
      enum: QUESTION_TYPES,
      required: true,
      validate: {
        validator: (value: string[]) => value.length > 0,
        message: "At least one question type is required",
      },
    },
    instructions: { type: String, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: Object.values(AssignmentStatus),
      default: AssignmentStatus.PENDING,
      index: true,
    },
    generatedPaper: generatedPaperSchema,
  },
  {
    timestamps: true,
    collection: "assignments",
  },
);

// Common dashboard queries: teacher history and status filtering.
assignmentSchema.index({ userId: 1, createdAt: -1 });
assignmentSchema.index({ userId: 1, status: 1 });
assignmentSchema.index({ status: 1, updatedAt: -1 });

export type AssignmentDocument = HydratedDocument<IAssignmentDocument>;

export const Assignment = model<IAssignmentDocument>(
  "Assignment",
  assignmentSchema,
);
