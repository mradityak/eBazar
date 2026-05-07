import { apiClient } from "../../services/apiClient";

export const getProducts = async () => {
    return await apiClient.get("/products?limit=20")
};

export const getProductById = async (id) => {
    return await apiClient.get(`/products/${id}`);
};

export const searchProducts = async (query) => {
    return await apiClient.get(`/products/search?q=${query}`);
};

export const getCategories = async () => {
    return await apiClient.get("/products/categories");
};