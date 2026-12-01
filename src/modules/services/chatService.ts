import * as chatRepository from "../repositories/chatRepository.js";
import { MessageRole, type ChatListType } from "../types/chatTypes.js";

export const getChats = async (): Promise<ChatListType[]> => {
  return await chatRepository.getChats();
};

export const createChat = (title: string) => {
  return chatRepository.createChat(title);
};

export const getChat = (chatId: string) => {
  return chatRepository.getChat(chatId);
};

export const addMessage = (chatId: string, content: string) => {
  return chatRepository.addMessage(chatId, { role: MessageRole.user, content });
};

export const deleteChat = (chatId: string) => {
  return chatRepository.deleteChat(chatId);
};
