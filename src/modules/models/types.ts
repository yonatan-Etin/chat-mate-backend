import type { InferSchemaType } from "mongoose";
import type { chatSchema, messageSchema } from "./chat.js";

export enum MessageRole {
  user = "user",
  assistant = "assistant",
}

export type Message = InferSchemaType<typeof messageSchema>;
export type Chat = InferSchemaType<typeof chatSchema>;
