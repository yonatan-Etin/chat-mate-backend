import { chats } from "../models/chat.js";
import type { ChatListItemType, Chat, MessageInput, MessageType } from "../types/chatTypes.js";

export const getChats = async (): Promise<ChatListItemType[]> => {
  return await chats.find({}, {}).select("-messages -updatedAt").sort({ updatedAt: -1 });
};

export const createChat = async (title: string): Promise<Chat> => {
  return await chats.create({ title, messages: [] });
};

export const getChatById = async (chatId: string): Promise<Chat | null> => {
  return await chats.findOne({ _id: chatId });
};

export const addMessage = async (chatId: string, message: MessageInput): Promise<MessageType | undefined> => {
  const chat = await chats.findByIdAndUpdate(
    chatId,
    {
      $push: { messages: message },
    },
    { new: true, runValidators: true },
  );

  return chat?.messages.at(-1);
};

export const deleteChat = async (chatId: string): Promise<Chat | null> => {
  return await chats.findByIdAndDelete(chatId);
};
