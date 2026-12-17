import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../env.js";
import { UnauthorizedError } from "../utils/exception.js";

const verifyAuth = (req: Request, _res: Response, next: NextFunction) => {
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
