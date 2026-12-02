import * as chatRepository from "../repositories/chatRepository.js";
import { NotFoundError } from "../../utils/error.js";
import type { Chat, ChatListItemType, MessageInput, MessageType } from "../types/chatTypes.js";
import { getBotResponse } from "./botService.js";
import { MAX_MESSAGES_PER_CHAT } from "../../utils/const.js";
import { ConversationLimitExceededError } from "../../utils/exception.js";

export const getChats = async (): Promise<ChatListItemType[]> => {
  return await chatRepository.getChats();
};

export const getChat = async (chatId: string): Promise<Chat> => {
  const chat = await chatRepository.getChatById(chatId);

  if (!chat) {
    throw new NotFoundError("Chat not found");
  }

  return chat;
};

export const createChat = (title: string): Promise<Chat> => {
  return chatRepository.createChat(title);
};

export const deleteChat = (chatId: string) => {
  return chatRepository.deleteChat(chatId);
};

export const messageExchange = async (chatId: string, message: MessageInput): Promise<MessageType | undefined> => {
  await chatRepository.addMessage(chatId, message);

  const chat = await getChat(chatId);

  if (!chat) {
    throw new NotFoundError("Chat not found");
  }

  if (chat.messages.length >= MAX_MESSAGES_PER_CHAT) {
    throw new ConversationLimitExceededError("Conversation message limit exceeded");
  }

  const chatHistory = chat.messages;
  const botResponse = await getBotResponse(chatHistory);

  const reply = await chatRepository.addMessage(chatId, botResponse);

  return reply;
};
