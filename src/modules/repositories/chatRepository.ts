import { NotImplementedError } from "@/utils/error.js";
import { chats } from "../models/chat.js";
import type { ChatListType, MessageType } from "../types/chatTypes.js";

export const getChats = async (): Promise<ChatListType[]> => {
  return await chats.find({}, {}).select("-messages").sort({ updatedAt: -1 });
};

export const createChat = async (_title: string): Promise<never> => {
  throw new NotImplementedError("Creating chats is not implemented");
};

export const getChat = async (_chatId: string): Promise<never> => {
  throw new NotImplementedError("Getting a chat is not implemented");
};

export const addMessage = async (_chatId: string, _message: Promise<MessageType>): Promise<never> => {
  throw new NotImplementedError("Adding chat messages is not implemented");
};

export const deleteChat = async (_chatId: string): Promise<never> => {
  throw new NotImplementedError("Deleting chats is not implemented");
};
