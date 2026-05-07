import { apiClient } from "../../services/apiClient";

export const loginUser = async ({ username, password }) => {
    return await apiClient.post("/auth/login", {
        username,
        password,
        expiresInMins: 30,
    });
};