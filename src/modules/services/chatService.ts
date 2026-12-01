import * as chatRepository from "../repositories/chatRepository.js";
import { MessageRole } from "../models/types.js";

export const listChats = () => chatRepository.listChats();

export const createChat = (title: string) => chatRepository.createChat(title);

export const getChat = (chatId: string) => chatRepository.getChat(chatId);

export const addMessage = (chatId: string, content: string) =>
  chatRepository.addMessage(chatId, { role: MessageRole.user, content });

export const deleteChat = (chatId: string) => chatRepository.deleteChat(chatId);
