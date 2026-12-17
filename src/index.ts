import { Router } from "express";
import healthRoute from "./routes/healthRoutes.js";
import authRouter from "./routes/authRoutes.js";
import verifyAuth from "./middleware/verifyAuth.js";
import chatsRouter from "./routes/chatRoutes.js";

const router = Router();
router.use("/health", healthRoute);
router.use("/auth", authRouter);
router.use("/chat", verifyAuth, chatsRouter);

export default router;
