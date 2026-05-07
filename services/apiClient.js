import axios from "axios";
import * as SecureStore from "expo-secure-store";


//    🔥 PUBLIC API (NO TOKEN)

const publicAPI = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});


//    🔐 PRIVATE API (WITH TOKEN)

const privateAPI = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

//    🔐 ATTACH TOKEN (PRIVATE ONLY)

privateAPI.interceptors.request.use(
    async (config) => {
        const token = await SecureStore.getItemAsync("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);


//    ❌ RESPONSE HANDLING (COMMON)

const responseHandler = async (error) => {
    const status = error.response?.status;

    // 🔐 Unauthorized
    if (status === 401) {
        await SecureStore.deleteItemAsync("token");
        console.log("Session expired. Please login again.");
    }

    // 🚫 Rate limit
    if (status === 429) {
        console.log("Rate limit hit 🚫");

        const retryAfter =
            error.response?.headers?.["retry-after"] || 2;

        await new Promise((res) =>
            setTimeout(res, retryAfter * 1000)
        );
    }

    // 🔥 Server error
    if (status >= 500) {
        console.log("Server error. Try again later.");
    }

    return Promise.reject(error);
};


//    🔁 APPLY RESPONSE INTERCEPTOR

publicAPI.interceptors.response.use(
    (res) => res,
    responseHandler
);

privateAPI.interceptors.response.use(
    (res) => res,
    responseHandler
);


//    📦 GENERIC METHODS

export const apiClient = {
    // 🔓 PUBLIC GET
    get: async (url, params = {}) => {
        const res = await publicAPI.get(url, { params });
        return res.data;
    },

    // 🔓 PUBLIC POST
    post: async (url, data = {}) => {
        const res = await publicAPI.post(url, data);
        return res.data;
    },

    // 🔐 PRIVATE GET
    privateGet: async (url) => {
        const res = await privateAPI.get(url);
        return res.data;
    },

    // 🔐 PRIVATE POST
    privatePost: async (url, data = {}) => {
        const res = await privateAPI.post(url, data);
        return res.data;
    },

    // 🔐 PRIVATE PUT
    privatePut: async (url, data = {}) => {
        const res = await privateAPI.put(url, data);
        return res.data;
    },

    // 🔐 PRIVATE DELETE
    privateDelete: async (url) => {
        const res = await privateAPI.delete(url);
        return res.data;
    },
};