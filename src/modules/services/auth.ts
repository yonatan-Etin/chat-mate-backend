import * as authRepository from "../repositories/authRepository.js";

export const login = (credentials: unknown) => {
    return authRepository.login(credentials);
};
