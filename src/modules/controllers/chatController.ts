import type { NextFunction, Request, Response } from "express";
import * as chatService from "../services/chatService.js";
import { zChatIdSchema, zChatTitleSchema, zMessageSchema } from "../schemas/chatSchema.js";

export const getChats = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const chats = await chatService.getChats();

    res.status(200).json(chats);
  } catch (error) {
    next(error);
  }
};

export const createChat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const parsedBody = zChatTitleSchema.parse(req.body);
    const chat = await chatService.createChat(parsedBody.title);

    res.status(201).json(chat);
  } catch (error) {
    next(error);
  }
};

export const getChat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const parsedChatId = zChatIdSchema.parse(req.params.chatId);
    const chat = await chatService.getChat(parsedChatId);

    res.status(200).json(chat);
  } catch (error) {
    next(error);
  }
};

export const messageExchange = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const parsedChatId = zChatIdSchema.parse(req.params.chatId);
    const parsedMessage = zMessageSchema.parse(req.body);
    const exchange = await chatService.messageExchange(parsedChatId, parsedMessage);

    res.status(201).json(exchange);
  } catch (error) {
    next(error);
  }
};

export const deleteChat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const parsedChatId = zChatIdSchema.parse(req.params.chatId);

    await chatService.deleteChat(parsedChatId);

    res.status(204).end();
  } catch (error) {
    next(error);
  }
};
