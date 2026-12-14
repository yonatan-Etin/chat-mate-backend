import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../env.js";
import { UnauthorizedError } from "../../utils/exception.js";
import { TOKEN_EXPIRATION_TIME, USER_NAME, USER_PASSWORD } from "../../utils/const.js";
import type { LoginCredentials } from "../types/authTypes.js";

export const login = ({ userName, password }: LoginCredentials): string => {
  if (userName !== USER_NAME || password !== USER_PASSWORD) {
    throw new UnauthorizedError("Invalid credentials");
  }

  return jwt.sign({}, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION_TIME });
};
