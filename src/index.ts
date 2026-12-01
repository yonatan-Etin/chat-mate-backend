import { Router } from "express";
import healthRoute from "./routes/healthRoute";
import authRouter from "./routes/authRoutes";
import verifyAuth from "./middleware/verifyAuth";
import chatsRouter from "./routes/chatRoutes";

const router = Router();
router.use("/health", healthRoute);
router.use( "/auth", authRouter);
router.use( "/chats", verifyAuth, chatsRouter);

export default router;
