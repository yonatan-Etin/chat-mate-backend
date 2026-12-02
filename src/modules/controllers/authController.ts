import type { NextFunction, Request, Response } from "express";
import * as authService from "../services/authService.js";
import { zLoginSchema } from "../schemas/authSchema.js";

export const login = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userName, password } = zLoginSchema.parse(req.body);
    const token = authService.login({ userName, password });

    res.json({ token });
  } catch (error) {
    
    next(error);
  }
};
