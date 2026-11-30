import { Router } from "express";
import healthRoute from "./routes/healthRoute";
import authRouter from "./routes/authRoutes";
import chatsRouter from "./routes/chatRoutes";

const router = Router();
router.use("/api/health", healthRoute);
router.use("/api/auth", authRouter);
router.use("/api/chats", chatsRouter);

export default router;
