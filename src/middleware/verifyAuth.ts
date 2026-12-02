import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../env.js";
import { UnauthorizedError } from "../utils/error.js";

const verifyAuth: RequestHandler = (req, _res, next) => {
  const token = req.headers.authorization?.match(/^Bearer\s+(\S+)$/i)?.[1];

  if (!token) {
    throw new UnauthorizedError("Bearer token required");
  }

  try {
    jwt.verify(token, JWT_SECRET);
  } catch {
    throw new UnauthorizedError("Invalid or expired token");
  }

  next();
};

export default verifyAuth;
