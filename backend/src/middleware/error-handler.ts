import type { NextFunction, Request, Response } from "express";

import { AppError } from "../utils/errors.js";
import { sendError } from "../utils/response.js";

export function notFoundHandler(_req: Request, res: Response) {
  sendError(res, "Route not found", 404);
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (error instanceof AppError) {
    sendError(res, error.message, error.statusCode);
    return;
  }

  if (error instanceof Error) {
    console.error(error.message);
    sendError(res, error.message, 500);
    return;
  }

  console.error("Unknown error:", error);
  sendError(res, "Internal server error", 500);
}
