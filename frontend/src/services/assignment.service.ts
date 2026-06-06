import api from "@/lib/api";
import type {
  Assignment,
  AssignmentStats,
  CreateAssignmentPayload,
} from "@/types/assignment";

const BASE_PATH = "/assignments";

export const assignmentService = {
  getAll: async (): Promise<Assignment[]> => {
    const { data } = await api.get<Assignment[]>(BASE_PATH);
    return data;
  },

  getById: async (id: string): Promise<Assignment> => {
    const { data } = await api.get<Assignment>(`${BASE_PATH}/${id}`);
    return data;
  },

  create: async (payload: CreateAssignmentPayload): Promise<Assignment> => {
    const formData = new FormData();
    formData.append("title", payload.title);
    formData.append("description", payload.description);
    formData.append("difficulty", payload.difficulty);

    if (payload.file) {
      formData.append("file", payload.file);
    }

    const { data } = await api.post<Assignment>(BASE_PATH, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return data;
  },

  getStats: async (): Promise<AssignmentStats> => {
    const { data } = await api.get<AssignmentStats>(`${BASE_PATH}/stats`);
    return data;
  },
};
