import type { AssessmentJobData } from "./assignment.types.js";

export const ASSESSMENT_QUEUE_NAME = "assessment-generation";

export const ASSESSMENT_JOB_NAME = "generate-assessment";

export const ASSIGNMENT_SOCKET_EVENTS = {
  PROCESSING: "assignment_processing",
  COMPLETED: "assignment_completed",
  FAILED: "assignment_failed",
} as const;

export type AssignmentSocketEvent =
  (typeof ASSIGNMENT_SOCKET_EVENTS)[keyof typeof ASSIGNMENT_SOCKET_EVENTS];

export interface AssignmentProcessingPayload {
  assignmentId: string;
  message?: string;
}

export interface AssignmentCompletedPayload {
  assignmentId: string;
  assignment: Record<string, unknown>;
}

export interface AssignmentFailedPayload {
  assignmentId: string;
  message: string;
}

export interface EnqueueAssessmentResult {
  jobId: string;
  assignmentId: string;
}

export type { AssessmentJobData };
