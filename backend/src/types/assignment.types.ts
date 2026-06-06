import type { Types } from "mongoose";

export enum AssignmentStatus {
  PENDING = "pending",
  PROCESSING = "processing",
  COMPLETED = "completed",
  FAILED = "failed",
}

export enum DifficultyLevel {
  EASY = "easy",
  MEDIUM = "medium",
  HARD = "hard",
}

export const QUESTION_TYPES = [
  "mcq",
  "short_answer",
  "long_answer",
  "true_false",
  "fill_in_blank",
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];

export interface GeneratedQuestion {
  text: string;
  difficulty: DifficultyLevel;
  marks: number;
  answer?: string;
}

export interface GeneratedSection {
  title: string;
  instruction: string;
  questions: GeneratedQuestion[];
}

export interface GeneratedPaper {
  sections: GeneratedSection[];
}

export interface IAssignment {
  userId: Types.ObjectId;
  schoolName: string;
  schoolAddress: string;
  className: string;
  subject: string;
  dueDate: Date;
  duration: number;
  totalMarks: number;
  questionCount: number;
  questionTypes: QuestionType[];
  instructions?: string;
  status: AssignmentStatus;
  generatedPaper?: GeneratedPaper;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAssignmentInput {
  userId: string;
  schoolName: string;
  schoolAddress: string;
  className: string;
  subject: string;
  dueDate: string;
  duration: number;
  totalMarks: number;
  questionCount: number;
  questionTypes: QuestionType[];
  instructions?: string;
}

export interface AssignmentResponse {
  id: string;
  userId: string;
  schoolName: string;
  schoolAddress: string;
  className: string;
  subject: string;
  dueDate: string;
  duration: number;
  totalMarks: number;
  questionCount: number;
  questionTypes: QuestionType[];
  instructions?: string;
  status: AssignmentStatus;
  generatedPaper?: GeneratedPaper;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentStats {
  total: number;
  pending: number;
  completed: number;
  failed: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
  };
}

export interface AssessmentJobData {
  assignmentId: string;
}
