import { apiClient } from "./apiClient";
import { RegisterRequest } from "./types";

export const register = async (data: RegisterRequest) => {
    const response = await apiClient.post("users/register", data);
    return response;
};
