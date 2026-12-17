import type { Types } from "mongoose";

export enum MessageRole {
  User = "user",
  Assistant = "assistant",
}

export type MessageType = {
  _id: Types.ObjectId;
  role: MessageRole;
  content: string;
  createdAt: Date;
};

export type MessageInput = Omit<MessageType, "_id" | "createdAt">;

export type Chat = {
  _id: Types.ObjectId;
  title: string;
  messages: MessageType[];
  createdAt: Date;
  updatedAt: Date;
};

export type ChatListItemType = Omit<Chat, "messages" | "updatedAt">;

export type MessageExchangeResult = {
  userMessage: MessageType;
  botMessage: MessageType;
};
