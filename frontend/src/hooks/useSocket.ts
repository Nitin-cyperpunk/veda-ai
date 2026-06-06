"use client";

import { useSocketContext } from "@/providers/socket-provider";

/** @deprecated Use useSocketContext or useAssignmentSocket instead */
export function useSocket() {
  return useSocketContext();
}
