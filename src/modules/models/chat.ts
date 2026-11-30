import mongoose, { Schema } from "mongoose";

export const messageSchema = new Schema(
  {
    role: { type: String, required: true },
    content: { type: String, required: true },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    toJSON: {
      transform: (_doc, ret) => {
        const { _id, ...rest } = ret;

        return { id: _id.toString(), ...rest };
      },
    },
  },
);

export const chatSchema = new Schema(
  {
    title: { type: String, required: true },
    messages: { type: [messageSchema], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        const { _id, ...rest} = ret;

        return { id: _id.toString(), ...rest };
      },
    },
  },
);

export const chats = mongoose.model("Chat", chatSchema);
