import { z } from "zod";

import type { QuestionType } from "./assignment.types.js";

export interface GeminiAssessmentInput {
  subject: string;
  className: string;
  totalMarks: number;
  questionTypes: QuestionType[];
  instructions?: string;
}

export const geminiQuestionSchema = z.object({
  text: z.string().trim().min(1, "Question text is required"),
  difficulty: z.enum(["easy", "medium", "hard"]),
  marks: z.number().int().positive("Marks must be a positive integer"),
  answer: z.string().trim().optional(),
});

export const geminiSectionSchema = z.object({
  title: z.string().trim().min(1, "Section title is required"),
  instruction: z.string(),
  questions: z.array(geminiQuestionSchema).min(1, "Section must have questions"),
});

export const geminiAssessmentResponseSchema = z.object({
  sections: z
    .array(geminiSectionSchema)
    .min(1, "Assessment must contain at least one section"),
});

export interface ValidatedQuestion {
  text: string;
  difficulty: "easy" | "medium" | "hard";
  marks: number;
  answer?: string;
}

export interface ValidatedSection {
  title: string;
  instruction: string;
  questions: ValidatedQuestion[];
}

export interface ValidatedAssessment {
  totalMarks: number;
  sections: ValidatedSection[];
}
