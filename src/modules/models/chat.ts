import mongoose, { Schema } from "mongoose";
import { MessageRole, type Chat, type MessageType } from "../types/chatTypes.js";

export const messageSchema = new Schema<MessageType>(
  {
    role: { type: String, enum: Object.values(MessageRole), required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        const { _id, ...rest } = ret;

        return { id: _id.toString(), ...rest };
      },
    },
  },
);

export const chatSchema = new Schema<Chat>(
  {
    title: { type: String, required: true },
    messages: { type: [messageSchema], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        const { _id, ...rest } = ret;

        return { id: _id.toString(), ...rest };
      },
    },
  },
);

export const chats = mongoose.model<Chat>("Chat", chatSchema);
