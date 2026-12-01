import mongoose from "mongoose";
import { z } from "zod";

export const zChatSchema = z.object({
  chatId: z.instanceof(mongoose.Types.ObjectId),
  title: z.string().min(2),
});

export const zChatIdSchema = zChatSchema.shape.chatId;

export const zChatTitleSchema = zChatSchema.shape.title;
