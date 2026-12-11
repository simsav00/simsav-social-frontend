import * as UserAPI from "@api/User";
import { AppError } from "@utils/AppError";

export const validateAlterPassword = async (old_password, new_password, confirm_password) => {

    old_password = old_password.trim();
    new_password = new_password.trim();
    confirm_password = confirm_password.trim();

    if(!old_password || !new_password || !confirm_password) {
        throw new Error("alterPasswordErrorEmpty");
    }

    if(new_password !== confirm_password) {
        throw new Error("alterPasswordMismatch");
    }

    const formData = new FormData();
    formData.append("old_password", old_password);
    formData.append("new_password", new_password);

    return await UserAPI.alterPassword(formData);
}

export const validateAlterBio = async (bio) => {

    bio = bio.trim();

    if(bio.length > 320) {
        throw new Error("alterBioErrorLength");
    }

    return await UserAPI.alterBio(bio);
}

export const validateAlterAvatar = async (avatar) => {

    if(!avatar) {
        throw new Error("alterAvatarErrorEmpty");
    }

    if(avatar?.size > 6 * 1048576) {
      throw new AppError("alterAvatarErrorFilesize", {
        i18n: {
            size: "6",
          },
        });
    }

    const formData = new FormData();
    formData.append("avatar", avatar);

    return await UserAPI.alterAvatar(formData);
}