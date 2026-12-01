import type { ErrorRequestHandler } from "express";
import {
  BadRequestError,
  NotFoundError,
  NotImplementedError,
  UnauthorizedError,
} from "../utils/error.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof UnauthorizedError) {
    res.status(401).json({ error: error.message });
    return;
  }

  if (error instanceof BadRequestError) {
    res.status(400).json({ error: error.message });
    return;
  }

  if (error instanceof NotFoundError) {
    res.status(404).json({ error: error.message });
    return;
  }

  if (error instanceof NotImplementedError) {
    res.status(501).json({ error: error.message });
    return;
  }

  console.error("Request failed", error);
  res.status(500).json({ error: "Internal server error" });
};
