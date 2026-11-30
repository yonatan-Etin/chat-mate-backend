import * as authRepository from "../repositories/auth.js";

export const login = (credentials: unknown) => authRepository.login(credentials);
