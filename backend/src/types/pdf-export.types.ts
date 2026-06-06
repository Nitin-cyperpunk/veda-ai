import type { Types } from "mongoose";

export interface IPdfExport {
  assignmentId: Types.ObjectId;
  pdfUrl: string;
  generatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePdfExportInput {
  assignmentId: string;
  pdfUrl: string;
  generatedAt?: Date;
}

export interface PdfExportResponse {
  id: string;
  assignmentId: string;
  pdfUrl: string;
  generatedAt: string;
  createdAt: string;
  updatedAt: string;
}
