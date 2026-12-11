import { fetchBackend } from "./api";

export const getAllUsers = async () => {
    return await fetchBackend("users/all");
}

export const getUser = async (user_id) => {
    return await fetchBackend(`users/${user_id}`);
}

export const alterBio = async (bio) => {
    return await fetchBackend("users/bio", {
        method: "PATCH",
        body: JSON.stringify({
            bio: bio,
        })
    });
}

export const alterAvatar = async (formData) => {
    return await fetchBackend("users/avatar", {
        method: "POST",
        body: formData,
    });
}

export const alterPassword = async (formData) => {
    return await fetchBackend("auth/password", {
        method: "POST",
        body: formData,
    });
}