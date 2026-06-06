import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  createAssignmentDefaultValues,
  type CreateAssignmentFormValues,
} from "@/types/assignment";

interface CreateAssignmentState {
  draft: CreateAssignmentFormValues;
  uploadedFileName: string | null;
  isSubmitted: boolean;
  setDraft: (values: Partial<CreateAssignmentFormValues>) => void;
  setUploadedFileName: (fileName: string | null) => void;
  setSubmitted: (isSubmitted: boolean) => void;
  resetDraft: () => void;
}

export const useCreateAssignmentStore = create<CreateAssignmentState>()(
  persist(
    (set) => ({
      draft: createAssignmentDefaultValues,
      uploadedFileName: null,
      isSubmitted: false,

      setDraft: (values) =>
        set((state) => ({
          draft: { ...state.draft, ...values },
          isSubmitted: false,
        })),

      setUploadedFileName: (fileName) => set({ uploadedFileName: fileName }),

      setSubmitted: (isSubmitted) => set({ isSubmitted }),

      resetDraft: () =>
        set({
          draft: createAssignmentDefaultValues,
          uploadedFileName: null,
          isSubmitted: false,
        }),
    }),
    {
      name: "veda-create-assignment-draft",
      partialize: (state) => ({
        draft: state.draft,
        uploadedFileName: state.uploadedFileName,
      }),
    },
  ),
);
