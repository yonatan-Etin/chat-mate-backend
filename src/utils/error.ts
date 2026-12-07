export class AppError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class BotApiError extends AppError {
  constructor(message: string) {
    super(502, message);
  }
}
