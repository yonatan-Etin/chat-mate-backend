import { Router } from "express";
import * as chatController from "../modules/controllers/chatController.js";

export const chatsRouter = Router();

chatsRouter.get("/", chatController.getChats);
chatsRouter.post("/", chatController.createChat);

chatsRouter.get("/:chatId", chatController.getChat);
chatsRouter.post("/:chatId/messages", chatController.addMessage);

chatsRouter.delete("/:chatId", chatController.deleteChat);

export default chatsRouter;
