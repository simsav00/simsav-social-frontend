import { fetchBackend } from "./api";

export const login = async (formData) => {
    return await fetchBackend("auth/login", {
        method: "POST",
        body: formData,
    });
}

export const register = async (formData) => {
    return await fetchBackend("auth/register", {
        method: "POST",
        body: formData,
    });
}

export const getMe = async () => {
    return await fetchBackend("users/me", { method: "GET" });
}

export const logout = async () => {
    return await fetchBackend("auth/logout", { method: "POST" });
}