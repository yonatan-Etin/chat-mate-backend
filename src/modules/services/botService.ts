import { MessageRole, type MessageType } from "../types/chatTypes"

export const getBotResponse = async(messageHistory: MessageType[]) => {
    return await {role: MessageRole.assistant, content: "placeholder bot reply"}
}