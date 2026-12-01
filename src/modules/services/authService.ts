import jwt from "jsonwebtoken";
import { JWT_SECRET, USER_NAME, USER_PASSWORD } from "@/env";
import { UnauthorizedError } from "@/utils/error.js";
import { TOKEN_EXPIRATION_TIME } from "@/utils/const";
import type { LoginCredentials } from "@/modules/types/authTypes";

export const login = ({ userName, password }: LoginCredentials): string => {
  if (userName !== USER_NAME || password !== USER_PASSWORD) {
    throw new UnauthorizedError("Invalid credentials");
  }

  return jwt.sign({}, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION_TIME });
};
