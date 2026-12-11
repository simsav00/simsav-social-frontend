import { fetchBackend } from "./api";

export const getAllPosts = async (offset = 0, limit = 16384) => {
    return await fetchBackend("posts", { method: "GET" }, {
        offset: offset,
        limit: limit,
    });
}

export const getAllUserPosts = async (user_id, offset = 0, limit = 16384) => {
    return await fetchBackend(`users/${user_id}/posts`, { method: "GET" }, {
        offset: offset,
        limit: limit,   
    });
}

export const getPost = async (post_id) => {
    return await fetchBackend(`posts/${post_id}`, { method: "GET" });
}

export const newPost = async (formData) => {
    return await fetchBackend("posts", {
        method: "POST",
        body: formData,
    });
}

export const editPost = async (post_id, title, description) => {
    return await fetchBackend(`posts/${post_id}`, {
        method: "PATCH",
        body: JSON.stringify({
            title: title,
            description: description,
        })
    });
}

export const deletePost = async (post_id) => {
    return await fetchBackend(`posts/${post_id}`, {
        method: "DELETE",
    });
}

export const likePost = async (post_id) => {
    return await fetchBackend(`posts/${post_id}/like`, {
        method: "PATCH",
    });
}