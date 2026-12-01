import type { ObjectId } from "mongoose";

export enum MessageRole {
  user = "user",
  assistant = "assistant",
}

export type MessageType = {
  _id: ObjectId;
  role: MessageRole;
  content: string;
  createdAt: Date;
};

export type ChatType = {
  _id: ObjectId;
  title: string;
  messages: MessageType[];
  createdAt: Date;
  updatedAt: Date;
};

export type ChatListType = Omit<ChatType, "messages">;
