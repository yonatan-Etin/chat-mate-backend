import { AppError } from "./error.js";

export class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(401, message);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string) {
    super(404, message);
  }
}

export class ConversationLimitExceededError extends AppError {
  constructor(message: string) {
    super(429, message);
  }
}
