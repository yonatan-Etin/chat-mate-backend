import { GoogleGenAI } from "@google/genai";
import { BOT_API_KEY } from "@/env.js";
import { BOT_MODEL, BOT_TIMEOUT } from "@/utils/const.js";
import { BotApiError } from "@/utils/error.js";
import { MessageRole, type MessageInput, type MessageType } from "../types/chatTypes.js";

export const getBotResponse = async (messageHistory: MessageType[], userMessage: MessageInput) => {
  const formattedHistory = messageHistory.map(({ role, content }) => ({
    type: role === MessageRole.Assistant ? ("model_output" as const) : ("user_input" as const),
    content: [{ type: "text" as const, text: content }],
  }));
  const formattedUserMessage = {
    type: "user_input" as const,
    content: [{ type: "text" as const, text: userMessage.content }],
  };

  try {
    const ai = new GoogleGenAI({ apiKey: BOT_API_KEY });
    const interaction = await ai.interactions.create(
      {
        model: BOT_MODEL,
        input: [...formattedHistory, formattedUserMessage],
      },
      { timeout_ms: BOT_TIMEOUT },
    );

    if (!interaction.output_text) {
      throw new Error;
    }

    return {
      role: MessageRole.Assistant,
      content: interaction.output_text,
    };
  } catch (error) {
    console.log("Bot reply failed:", error);
    throw new BotApiError("Bot reply failed");
  }
};
