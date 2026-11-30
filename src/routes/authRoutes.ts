import { Router } from "express";
import * as authController from "../modules/controllers/authController.js";

const authRouter = Router();

authRouter.post("/login", authController.login);

export default authRouter;
