import { z } from "zod";
import { MessageRole } from "../types/chatTypes.js";

export const zChatIdSchema = z.string().regex(/^[a-f\d]{24}$/i, "Invalid chat id");

export const zChatTitleSchema = z.object({
  title: z.string().min(1),
});

export const zMessageSchema = z.object({
  role: z.enum(MessageRole),
  content: z.string().min(1),
});
