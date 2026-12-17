import * as chatRepository from "../repositories/chatRepository.js";
import type { Chat, ChatListItemType, MessageExchangeResult, MessageInput, MessageType } from "../types/chatTypes.js";
import { getBotResponse } from "./botService.js";
import { MAX_MESSAGES_PER_CHAT } from "../../utils/const.js";
import { ConversationLimitExceededError, NotFoundError } from "../../utils/exception.js";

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

export const deleteChat = async (chatId: string): Promise<void> => {
  const deletedChat = await chatRepository.deleteChat(chatId);

  if (!deletedChat) {
    throw new NotFoundError("Chat not found");
  }
};

export const messageExchange = async (chatId: string, message: MessageInput): Promise<MessageExchangeResult> => {
  const chat = await getChat(chatId);

  if (chat.messages.length > MAX_MESSAGES_PER_CHAT) {
    throw new ConversationLimitExceededError("Conversation message limit exceeded");
  }

  const savedUserMessage = await chatRepository.addMessage(chatId, message);

  if (!savedUserMessage) {
    throw new NotFoundError("Failed to save user message");
  }

  const botResponse = await getBotResponse(chat.messages, message);

  const savedBotMessage = await chatRepository.addMessage(chatId, botResponse);
 
  if (!savedBotMessage) {
    throw new NotFoundError("Failed to save bot message");
  }

  return {
    userMessage: savedUserMessage,
    botMessage: savedBotMessage,
  };
};
