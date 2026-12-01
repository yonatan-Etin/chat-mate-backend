import type { RequestHandler } from "express";
import * as chatService from "../services/chatService.js";
import {
  zChatIdSchema,
  zChatTitleSchema,
} from "../schemas/chatSchema.js";

export const getChats: RequestHandler = async (_req, res) => {
  res.json(await chatService.listChats());
};

export const createChat: RequestHandler = async (req, res) => {
  const parsedTitle = zChatTitleSchema.safeParse(req.body?.title);
  if (!parsedTitle.success) throw parsedTitle.error;

  res.status(201).json(await chatService.createChat(parsedTitle.data));
};

export const getChat: RequestHandler = async (req, res) => {
  const parsedChatId = zChatIdSchema.safeParse(req.params.chatId);
  if (!parsedChatId.success) throw parsedChatId.error;

  res.json(await chatService.getChat(String(parsedChatId.data)));
};

export const addMessage: RequestHandler = async (req, res) => {
  const parsedChatId = zChatIdSchema.safeParse(req.params.chatId);
  if (!parsedChatId.success) throw parsedChatId.error;

  res.status(201).json(
    await chatService.addMessage(
      String(parsedChatId.data),
      req.body?.content,
    ),
  );
};

export const deleteChat: RequestHandler = async (req, res) => {
  const parsedChatId = zChatIdSchema.safeParse(req.params.chatId);
  if (!parsedChatId.success) throw parsedChatId.error;

  await chatService.deleteChat(String(parsedChatId.data));
  res.status(204).end();
};
