import { Router } from "express";
import * as chatController from "../modules/controllers/chatController.js";

const chatsRouter = Router();

chatsRouter.get("/:chatId", chatController.getChat)
chatsRouter.get("/", chatController.getChats);

chatsRouter.post("/:chatId/messages", chatController.messageExchange);
chatsRouter.post("/", chatController.createChat);
chatsRouter.delete("/:chatId", chatController.deleteChat);

export default chatsRouter;
