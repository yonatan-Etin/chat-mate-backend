import type { RequestHandler } from "express";
import * as authService from "../services/authService.js";
import { zLoginSchema } from "../schemas/authSchema.js";

export const login: RequestHandler = (req, res, next) => {
  try {
    const { userName, password } = zLoginSchema.parse(req.body);
    const token = authService.login({ userName, password });

    res.json({ token });
  } catch (error) {
    
    next(error);
  }
};
