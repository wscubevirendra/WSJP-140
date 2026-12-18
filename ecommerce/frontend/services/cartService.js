import api from "@/lib/api";

// Get logged-in user's cart
export const getCartAPI = async () => {
    const response = await api.get("/cart");
    return response.data;
};

// Add product to cart
export const addToCartAPI = async (data) => {
    const response = await api.post(
        "/cart/add",
        data
    );

    return response.data;
};

// Merge guest cart after login
export const mergeCartAPI = async (items) => {
    const response = await api.post(
        `/cart/merge`,
        { items }
    );

    return response.data;
};

// Remove product from cart
export const removeFromCartAPI = async (productId) => {
    const response = await api.delete(
        `/cart/${productId}`
    );

    return response.data;
};

// Update product quantity
export const updateCartAPI = async (productId, quantity) => {
    const response = await api.patch(
        `/cart/${productId}`,
        { quantity },
    );

    return response.data;
};

// Clear complete cart
export const clearCartAPI = async () => {
    const response = await api.delete(
        `/cart/clear`
    );

    return response.data;
};
