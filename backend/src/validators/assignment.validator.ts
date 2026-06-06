import { z } from "zod";

import { QUESTION_TYPES } from "../types/assignment.types.js";

export const createAssignmentSchema = z.object({
  userId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid user id"),
  schoolName: z.string().trim().min(1, "School name is required"),
  schoolAddress: z.string().trim().min(1, "School address is required"),
  className: z.string().trim().min(1, "Class name is required"),
  subject: z.string().trim().min(1, "Subject is required"),
  dueDate: z
    .string()
    .min(1, "Due date is required")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Invalid due date"),
  duration: z.coerce
    .number({ error: "Duration must be a number" })
    .int()
    .positive("Duration must be greater than 0")
    .max(480, "Duration cannot exceed 480 minutes"),
  totalMarks: z.coerce
    .number({ error: "Total marks must be a number" })
    .int()
    .positive("Total marks must be greater than 0")
    .max(1000, "Total marks cannot exceed 1000"),
  questionCount: z.coerce
    .number({ error: "Question count must be a number" })
    .int()
    .positive("Question count must be greater than 0")
    .max(100, "Question count cannot exceed 100"),
  questionTypes: z
    .array(z.enum(QUESTION_TYPES))
    .min(1, "At least one question type is required"),
  instructions: z.string().trim().max(2000).optional(),
});

export const updateAssignmentStatusSchema = z.object({
  status: z.enum(["pending", "processing", "completed", "failed"]),
});

export const assignmentIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid assignment id"),
});

export const generatedPaperSchema = z.object({
  sections: z
    .array(
      z.object({
        title: z.string().trim().min(1),
        instruction: z.string(),
        questions: z
          .array(
            z.object({
              text: z.string().trim().min(1),
              difficulty: z.enum(["easy", "medium", "hard"]),
              marks: z.number().int().positive(),
              answer: z.string().trim().optional(),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export type CreateAssignmentBody = z.infer<typeof createAssignmentSchema>;
export type UpdateAssignmentStatusBody = z.infer<
  typeof updateAssignmentStatusSchema
>;
