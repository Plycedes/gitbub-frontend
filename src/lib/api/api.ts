import { apiClient } from "./apiClient";
import {
    CreateRepoRequest,
    LoginRequest,
    RefreshRequest,
    RegisterRequest,
    UpdateAvatarRequest,
} from "./types";

export const register = async (data: RegisterRequest) => {
    const response = await apiClient.post("users/register", data);
    return response;
};

export const login = async (data: LoginRequest) => {
    const response = await apiClient.post("users/login", data);
    return response;
};

export const logout = async () => {
    const response = await apiClient.post("users/logout");
    return response;
};

export const refreshAccessToken = async (data: RefreshRequest) => {
    const response = await apiClient.post("users/refresh-token", data);
    return response;
};

export const updateAvatar = async (data: UpdateAvatarRequest) => {
    const response = await apiClient.post("users/update-avatar", data);
    return response;
};

export const createRepo = async (data: CreateRepoRequest) => {
    const response = await apiClient.post("repos/create", data);
    return response;
};
