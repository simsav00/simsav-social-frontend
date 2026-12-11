import * as PostAPI from "@api/Post";

const validateFields = (title, desc) => {

    if(!title) {
        throw new Error("postErrorTitleEmpty");
    }

    if (title.length < 3) {
      throw new Error("postErrorTitleLength");
    }

    if(title.length > 96) {
        throw new Error("postErrorTitleLength");
    }

    if(desc.length > 320) {
        throw new Error("postErrorDescLength");
    }

    return true;
}

export const validateNewPost = async (title, desc, file = null) => {

    validateFields(title, desc);

    if(file && file?.size > 20 * 1048576) {
        throw new Error("postErrorFileSize");
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", desc);

    if(file) {
        formData.append("file", file);
    }

    return await PostAPI.newPost(formData);
}

export const validateEditPost = async (post_id, title, desc) => {

    validateFields(title, desc);

    return await PostAPI.editPost(post_id, title, desc);
}   