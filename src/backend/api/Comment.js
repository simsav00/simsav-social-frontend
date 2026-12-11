import { fetchBackend } from "./api";

export const getComments = async (post_id, offset = 0, limit = 314172) => {
    return await fetchBackend(`posts/${post_id}/comments`, { method: "GET" } , {
        offset: offset,
        limit: limit,
    });
}

export const newComment = async (post_id, formData) => {
    return await fetchBackend(`posts/${post_id}/comments`, {
        method: "POST",
        body: formData,
    });
}

export const deleteComment = async (comment_id) => {
    return await fetchBackend(`comments/${comment_id}`, {
        method: "DELETE",
    });
}