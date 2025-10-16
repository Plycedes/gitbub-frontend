// utils/authRefresh.ts
import axios from "axios";
import { BASE_API_URL } from "../constants";

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

const performLogout = async () => {
    localStorage.clear();
    window.location.href = "/login";
};

const subscribeTokenRefresh = (cb: (token: string) => void) => {
    refreshSubscribers.push(cb);
};

const onRefreshed = (newAccessToken: string) => {
    refreshSubscribers.forEach((cb) => cb(newAccessToken));
    refreshSubscribers = [];
};

export const refreshTokens = async (): Promise<string | null> => {
    if (isRefreshing) {
        return new Promise((resolve) => {
            subscribeTokenRefresh((newToken) => resolve(newToken));
        });
    }

    isRefreshing = true;
    try {
        const refreshToken = localStorage.get("refresh");
        if (!refreshToken) {
            await performLogout();
            return null;
        }

        const response = await axios.post(`${BASE_API_URL}/users/refresh-token`, {
            refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data.data;

        localStorage.set("access", accessToken);
        localStorage.set("refresh", newRefreshToken);

        onRefreshed(accessToken);
        isRefreshing = false;
        return accessToken;
    } catch (err) {
        console.error("Refresh token failed:", err);
        isRefreshing = false;
        await performLogout();
        return null;
    }
};
