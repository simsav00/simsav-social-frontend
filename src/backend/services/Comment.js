import * as CommentAPI from "@api/Comment";

export const validateComment = async (post_id, comment) => {

    if(!comment) throw new Error("commentErrorEmpty");

    if(comment.length > 1024) {
        throw new Error("commentErrorLength");
    }

    const formData = new FormData();
    formData.append("comment", comment);

    return await CommentAPI.newComment(post_id, formData);
}