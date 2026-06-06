import { z } from "zod";

export type AssignmentStatus = "draft" | "published" | "archived";
export type DifficultyLevel = "easy" | "medium" | "hard";

export const QUESTION_TYPES = [
  "mcq",
  "short_answer",
  "long_answer",
  "true_false",
  "fill_in_blank",
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];

export const QUESTION_TYPE_OPTIONS: {
  value: QuestionType;
  label: string;
}[] = [
  { value: "mcq", label: "Multiple Choice (MCQ)" },
  { value: "short_answer", label: "Short Answer" },
  { value: "long_answer", label: "Long Answer" },
  { value: "true_false", label: "True / False" },
  { value: "fill_in_blank", label: "Fill in the Blank" },
];

export interface Assignment {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  status: AssignmentStatus;
  createdAt: string;
  updatedAt: string;
  fileUrl?: string;
}

export interface CreateAssignmentPayload {
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  file?: File;
}

export interface AssignmentStats {
  total: number;
  published: number;
  draft: number;
}

export const createAssignmentSchema = z.object({
  schoolName: z
    .string()
    .trim()
    .min(2, "School name must be at least 2 characters"),
  schoolAddress: z
    .string()
    .trim()
    .min(5, "School address must be at least 5 characters"),
  class: z.string().trim().min(1, "Class is required"),
  subject: z.string().trim().min(2, "Subject must be at least 2 characters"),
  dueDate: z
    .string()
    .min(1, "Due date is required")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Enter a valid date"),
  duration: z.coerce
    .number({ error: "Duration must be a number" })
    .int("Duration must be a whole number")
    .min(1, "Duration must be at least 1 minute")
    .max(480, "Duration cannot exceed 480 minutes"),
  totalMarks: z.coerce
    .number({ error: "Total marks must be a number" })
    .int("Total marks must be a whole number")
    .min(1, "Total marks must be at least 1")
    .max(1000, "Total marks cannot exceed 1000"),
  questionCount: z.coerce
    .number({ error: "Question count must be a number" })
    .int("Question count must be a whole number")
    .min(1, "At least 1 question is required")
    .max(100, "Question count cannot exceed 100"),
  questionTypes: z
    .array(z.enum(QUESTION_TYPES))
    .min(1, "Select at least one question type"),
  additionalInstructions: z
    .string()
    .trim()
    .max(2000, "Instructions cannot exceed 2000 characters")
    .optional(),
});

export type CreateAssignmentFormValues = z.infer<typeof createAssignmentSchema>;

export const createAssignmentDefaultValues: CreateAssignmentFormValues = {
  schoolName: "",
  schoolAddress: "",
  class: "",
  subject: "",
  dueDate: "",
  duration: 60,
  totalMarks: 100,
  questionCount: 10,
  questionTypes: [],
  additionalInstructions: "",
};
