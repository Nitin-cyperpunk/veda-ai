"use client";

import { useEffect } from "react";

import {
  joinAssignmentRoom,
  leaveAssignmentRoom,
} from "@/lib/socket";
import { useSocketContext } from "@/providers/socket-provider";
import {
  ASSIGNMENT_SOCKET_EVENTS,
  type AssignmentCompletedPayload,
  type AssignmentFailedPayload,
  type AssignmentProcessingPayload,
} from "@/types/socket";

interface UseAssignmentSocketOptions {
  assignmentId: string;
  onProcessing?: (payload: AssignmentProcessingPayload) => void;
  onCompleted?: (payload: AssignmentCompletedPayload) => void;
  onFailed?: (payload: AssignmentFailedPayload) => void;
}

export function useAssignmentSocket({
  assignmentId,
  onProcessing,
  onCompleted,
  onFailed,
}: UseAssignmentSocketOptions) {
  const { socket, isConnected } = useSocketContext();

  useEffect(() => {
    if (!assignmentId || !isConnected) {
      return;
    }

    joinAssignmentRoom(assignmentId);

    const handleProcessing = (payload: AssignmentProcessingPayload) => {
      if (payload.assignmentId === assignmentId) {
        onProcessing?.(payload);
      }
    };

    const handleCompleted = (payload: AssignmentCompletedPayload) => {
      if (payload.assignmentId === assignmentId) {
        onCompleted?.(payload);
      }
    };

    const handleFailed = (payload: AssignmentFailedPayload) => {
      if (payload.assignmentId === assignmentId) {
        onFailed?.(payload);
      }
    };

    socket.on(ASSIGNMENT_SOCKET_EVENTS.PROCESSING, handleProcessing);
    socket.on(ASSIGNMENT_SOCKET_EVENTS.COMPLETED, handleCompleted);
    socket.on(ASSIGNMENT_SOCKET_EVENTS.FAILED, handleFailed);

    return () => {
      socket.off(ASSIGNMENT_SOCKET_EVENTS.PROCESSING, handleProcessing);
      socket.off(ASSIGNMENT_SOCKET_EVENTS.COMPLETED, handleCompleted);
      socket.off(ASSIGNMENT_SOCKET_EVENTS.FAILED, handleFailed);
      leaveAssignmentRoom(assignmentId);
    };
  }, [
    assignmentId,
    isConnected,
    onCompleted,
    onFailed,
    onProcessing,
    socket,
  ]);

  return { isConnected };
}
