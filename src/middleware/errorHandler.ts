import type { ErrorRequestHandler, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../utils/error.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res: Response, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ statusCode: 400, message: "Invalid input" });
    return;
  }

  if (error.type === "entity.parse.failed") {
    res.status(400).json({ statusCode: 400, message: "Invalid JSON" });
    return;
  }

  if (error instanceof AppError) {
    res.status(error.statusCode).json({ statusCode: error.statusCode, message: error.message });
    return;
  }

  console.error("Request failed", error);
  res.status(500).json({ statusCode: 500, message: "Internal server error" });
};
