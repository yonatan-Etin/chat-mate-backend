import { Router } from "express";
import healthRoute from "./routes/healthRoute.js";
import authRouter from "./routes/authRoutes.js";
import chatsRouter from "./routes/chatRoutes.js";

const router = Router();
router.use("/api/health", healthRoute);
router.use("/api/auth", authRouter);
router.use("/api/chats", chatsRouter);

export default router;