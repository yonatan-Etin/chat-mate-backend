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

export const createChat = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const input = zChatTitleSchema.parse(req.body);
    const chat = await chatService.createChat(input.title);

    res.status(201).json(chat);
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

export const messageExchange = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const chatId = zChatIdSchema.parse(req.params.chatId);
    const message = zMessageSchema.parse(req.body);

    const reply = await chatService.messageExchange(chatId, message);

    res.status(201).json(reply);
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
