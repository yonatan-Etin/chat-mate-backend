import { Router } from "express";
import healthRoute from "./routes/healthRoute.js";
import authRouter from "./routes/authRoutes.js";
import verifyAuth from "./middleware/verifyAuth.js";
import chatsRouter from "./routes/chatRoutes.js";

const router = Router();
router.use("/health", healthRoute);
router.use("/auth", authRouter);
router.use("/chats", verifyAuth, chatsRouter);

export default router;
