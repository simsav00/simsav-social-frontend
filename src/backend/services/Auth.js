import * as AuthAPI from "@api/Auth"

export const validateLogin = async (username, password, turnstileToken) => {

    username = username.trim();
    password = password.trim();

    if(!username || !password) {
        throw new Error("loginErrorEmpty");
    }

    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);
    formData.append("cf-turnstile-response", turnstileToken);

    const result = await AuthAPI.login(formData);

    if(result?.status === 400) {
        throw new Error(result?.message || "Bad request.");
    }

    if(result?.status === 401) {
        throw new Error("loginError401");
    }

    return result;
}

export const validateRegister = async (username, password, confirm_password, turnstileToken) => {

    username = username.trim();
    password = password.trim();
    confirm_password = confirm_password.trim();

    if(!username || !password || !confirm_password) {
        throw new Error("registerErrorEmpty");
    }

    if(username.length < 3 || username.length > 20) {
        throw new Error("registerErrorUsername");
    }

    if(password.length < 6 || password.length > 32) {
        throw new Error("registerErrorPassword");
    }

    if(password !== confirm_password) {
        throw new Error("registerErrorMismatch");
    }

    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);
    formData.append("cf-turnstile-response", turnstileToken);

    const result = await AuthAPI.register(formData);

    if(result?.status === 400) {
        throw new Error(result?.message || "Bad request.");
    }

    if(result?.status === 409) {
        throw new Error("registerError409");
    }

    return result;
}

