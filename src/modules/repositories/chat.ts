import { NotImplementedError } from "../../utils/error.js";
import type { Message } from "../models/types.js";

export const listChats = async (): Promise<never> => {
  throw new NotImplementedError("Listing chats is not implemented");
};

export const createChat = async (_title: string): Promise<never> => {
  throw new NotImplementedError("Creating chats is not implemented");
};

export const getChat = async (_chatId: string): Promise<never> => {
  throw new NotImplementedError("Getting a chat is not implemented");
};

export const addMessage = async (
  _chatId: string,
  _message: Pick<Message, "role" | "content">,
): Promise<never> => {
  throw new NotImplementedError("Adding chat messages is not implemented");
};

export const deleteChat = async (_chatId: string): Promise<never> => {
  throw new NotImplementedError("Deleting chats is not implemented");
};
