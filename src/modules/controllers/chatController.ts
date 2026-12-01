import type { NextFunction, Request, Response } from "express";
import * as chatService from "../services/chatService.js";
import { zChatIdSchema, zChatTitleSchema } from "../schemas/chatSchema.js";

export const getChats = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const chats = await chatService.getChats();

    res.status(200).json(chats);
  } catch (error) 
  {
    next(error);
  }
};

export const createChat = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const title = zChatTitleSchema.parse(req.body?.title);

    const reply = await chatService.createChat(title);
    res.status(201).json(reply);
  } catch (error) {
    next(error);
  }
};

export const getChat = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chatId = zChatIdSchema.parse(req.params.chatId);

    const chat = await chatService.getChat(String(chatId));
    res.status(200).json(chat);
  } catch (error) {
    next(error);
  }
};

export const addMessage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chatId = zChatIdSchema.parse(req.params.chatId);

    const result = await chatService.addMessage(String(chatId), req.body?.content);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const deleteChat = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chatId = zChatIdSchema.parse(req.params.chatId);

    await chatService.deleteChat(String(chatId));
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};
