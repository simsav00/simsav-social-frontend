export const handleResponse = async (res) => {
    if(res.status > 499) throw new Error(`Internal server error. (${res.status})`);
    return await res.json();
};

export const fetchBackend = async (url, options = {}, params = {}) => {

    const url_params = new URLSearchParams(params);

    const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}${url}?${url_params}`, {
        method: options?.method || "GET",
        cache: "no-store",
        credentials: "include",
        headers: {
            ...(import.meta.env.VITE_BACKEND_API_KEY ? { "X-API-KEY": import.meta.env.VITE_BACKEND_API_KEY } : {}),
            ...options?.header
        },
        ...options,
    });

    return await handleResponse(res);
};  
