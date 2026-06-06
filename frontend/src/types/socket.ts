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

export type AssignmentSocketPayload =
  | AssignmentProcessingPayload
  | AssignmentCompletedPayload
  | AssignmentFailedPayload;
