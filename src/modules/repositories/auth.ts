import { NotImplementedError } from "../../utils/error.js";

export const login = async (_credentials: unknown): Promise<never> => {
  throw new NotImplementedError("Authentication is not implemented");
};
