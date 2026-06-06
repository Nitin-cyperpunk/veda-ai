import { z } from "zod";

export const createPdfExportSchema = z.object({
  assignmentId: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid assignment id"),
  pdfUrl: z.string().url("PDF URL must be valid"),
  generatedAt: z.coerce.date().optional(),
});

export type CreatePdfExportBody = z.infer<typeof createPdfExportSchema>;
