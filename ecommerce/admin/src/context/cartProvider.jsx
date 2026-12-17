
"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import {
    readCart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart
} from "@/lib/guestCart";

import useAuth from "@/hooks/useAuth";

import {
    getCartAPI,
    addToCartAPI,
    mergeCartAPI,
    removeFromCartAPI,
    updateCartAPI,
    clearCartAPI
} from "@/services/cartService";

const CartContext = createContext(null);

export function CartProvider({ children }) {

    const { user, loading } = useAuth();

    const [items, setItems] = useState([]);

    // Convert guest cart into common frontend format
    const formatGuestCart = (cart) => {
        return cart.map(item => ({
            id: item.id,
            title: item.title,
            thumbnail: item.thumbnail,
            price: item.price,
            discountPrice: item.discountPrice,
            quantity: item.qty
        }));
    };

    // Convert database cart into common frontend format
    const formatDatabaseCart = (cart) => {
        return cart.map(item => {
            const product = item.product;

            return {
                id: product._id,
                title: product.name,
                thumbnail: product.thumbnail,
                price: product.price,
                discountPrice: product.discountPrice || product.finalPrice,
                quantity: item.quantity
            };
        });
    };

    // Get cart from database
    const loadDatabaseCart = async () => {
        try {
            const response = await getCartAPI();

            const cartItems = response.cart.items || [];

            setItems(formatDatabaseCart(cartItems));

        } catch (error) {
            console.log("Cart loading error:", error);
        }
    };

    // Handle guest and logged-in cart initialization
    useEffect(() => {

        if (loading) return;

        const initializeCart = async () => {

            // Guest user
            if (!user) {
                const guestCart = readCart();

                setItems(formatGuestCart(guestCart));

                return;
            }

            // Logged-in user
            const guestCart = readCart();

            try {

                // Merge guest cart after login
                if (guestCart.length > 0) {

                    const mergeItems = guestCart.map(item => ({
                        productId: item.id,
                        quantity: item.qty
                    }));

                    await mergeCartAPI(mergeItems);

                    // Clear localStorage after successful merge
                    clearCart();
                }

                // Load final cart from database
                await loadDatabaseCart();

            } catch (error) {
                console.log("Cart initialization error:", error);
            }
        };

        initializeCart();

    }, [user?._id, loading]);

    // Add product to cart
    const addItem = async (product) => {

        // Guest user
        if (!user) {

            const updatedCart = addToCart(product);

            setItems(formatGuestCart(updatedCart));

            return;
        }

        // Logged-in user
        try {

            await addToCartAPI({
                productId: product._id || product.id,
                quantity: 1
            });

            await loadDatabaseCart();

        } catch (error) {
            console.log("Add to cart error:", error);
        }
    };

    // Remove product
    const removeItem = async (id) => {

        if (!user) {

            const updatedCart = removeFromCart(id);

            setItems(formatGuestCart(updatedCart));

            return;
        }

        try {

            await removeFromCartAPI(id);

            await loadDatabaseCart();

        } catch (error) {
            console.log("Remove cart error:", error);
        }
    };

    // Update quantity
    const updateQuantity = async (id, quantity) => {

        if (quantity < 1) return;

        if (!user) {

            const updatedCart = updateCartQuantity(id, quantity);

            setItems(formatGuestCart(updatedCart));

            return;
        }

        try {

            await updateCartAPI(id, quantity);

            await loadDatabaseCart();

        } catch (error) {
            console.log("Update quantity error:", error);
        }
    };

    // Clear entire cart
    const emptyCart = async () => {

        if (!user) {

            clearCart();

            setItems([]);

            return;
        }

        try {

            await clearCartAPI();

            setItems([]);

        } catch (error) {
            console.log("Clear cart error:", error);
        }
    };

    // Total quantity
    const totalItems = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Subtotal
    const subtotal = items.reduce(
        (total, item) => {
            const price = item.discountPrice || item.price;

            return total + price * item.quantity;
        },
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                addItem,
                removeItem,
                updateQuantity,
                emptyCart,
                totalItems,
                subtotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartContext;
