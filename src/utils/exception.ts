import { AppError } from "./error.js";

export class ConversationLimitExceededError extends AppError {
  constructor(message: string) {
    super(429, message);
  }
}
