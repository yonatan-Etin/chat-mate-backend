import type { RequestHandler } from "express";
import * as authService from "../services/auth.js";

export const login: RequestHandler = async (req, res) => {
  res.json(await authService.login(req.body));
};