import { create } from "zustand";

import { assignmentService } from "@/services/assignment.service";
import type { Assignment, AssignmentStats } from "@/types/assignment";

interface AssignmentState {
  assignments: Assignment[];
  currentAssignment: Assignment | null;
  stats: AssignmentStats | null;
  isLoading: boolean;
  error: string | null;
  fetchAssignments: () => Promise<void>;
  fetchAssignmentById: (id: string) => Promise<void>;
  fetchStats: () => Promise<void>;
  clearError: () => void;
}

export const useAssignmentStore = create<AssignmentState>((set) => ({
  assignments: [],
  currentAssignment: null,
  stats: null,
  isLoading: false,
  error: null,

  fetchAssignments: async () => {
    set({ isLoading: true, error: null });

    try {
      const assignments = await assignmentService.getAll();
      set({ assignments, isLoading: false });
    } catch {
      set({ error: "Failed to load assignments", isLoading: false });
    }
  },

  fetchAssignmentById: async (id) => {
    set({ isLoading: true, error: null });

    try {
      const currentAssignment = await assignmentService.getById(id);
      set({ currentAssignment, isLoading: false });
    } catch {
      set({ error: "Failed to load assignment", isLoading: false });
    }
  },

  fetchStats: async () => {
    try {
      const stats = await assignmentService.getStats();
      set({ stats });
    } catch {
      set({ error: "Failed to load stats" });
    }
  },

  clearError: () => set({ error: null }),
}));
