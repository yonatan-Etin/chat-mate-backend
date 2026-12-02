import type { Types } from "mongoose";

export enum MessageRole {
  user = "user",
  assistant = "assistant",
}

export type MessageType = {
  _id: Types.ObjectId;
  role: MessageRole;
  content: string;
  createdAt: Date;
};

export type MessageInput = {
  role: MessageRole;
  content: string;
};

export type Chat = {
  _id: Types.ObjectId;
  title: string;
  messages: MessageType[];
  createdAt: Date;
  updatedAt: Date;
};

export type ChatListItemType = Omit<Chat, "messages" | "updatedAt">;
