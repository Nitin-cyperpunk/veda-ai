import type { Express } from "express";

import assignmentRoutes from "./assignment.routes.js";

export function registerRoutes(app: Express) {
  app.use("/api/assignments", assignmentRoutes);
}
