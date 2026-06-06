import { Schema, model, type Document, type HydratedDocument, type Types } from "mongoose";

import type { IPdfExport } from "../types/pdf-export.types.js";

export interface IPdfExportDocument extends IPdfExport, Document {
  _id: Types.ObjectId;
}

const pdfExportSchema = new Schema<IPdfExportDocument>(
  {
    assignmentId: {
      type: Schema.Types.ObjectId,
      ref: "Assignment",
      required: true,
      index: true,
    },
    pdfUrl: {
      type: String,
      required: true,
      trim: true,
    },
    generatedAt: {
      type: Date,
      required: true,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
    collection: "pdf_exports",
  },
);

// Allows quick lookup of the latest export for an assignment.
pdfExportSchema.index({ assignmentId: 1, generatedAt: -1 });

export type PdfExportDocument = HydratedDocument<IPdfExportDocument>;

export const PdfExport = model<IPdfExportDocument>(
  "PdfExport",
  pdfExportSchema,
);
