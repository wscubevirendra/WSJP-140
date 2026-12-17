
const CART_KEY = "kurti-cove-cart";

// Get guest cart
export const readCart = () => {
    if (typeof window === "undefined") return [];

    const cart = localStorage.getItem(CART_KEY);

    return cart ? JSON.parse(cart) : [];
};

// Save guest cart
const saveCart = (items) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
};

// Add product to guest cart
export const addToCart = (product) => {
    const cart = readCart();

    const id = String(product.id  || product._id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({
            id,
            title: product.title || product.name,
            thumbnail: product.thumbnail,
            price: product.price,
            discountPrice: product.discountPrice,
            qty: 1
        });
    }

    saveCart(cart);

    return cart;
};

// Remove product
export const removeFromCart = (id) => {
    const cart = readCart();

    const updatedCart = cart.filter(
        item => item.id !== String(id)
    );

    saveCart(updatedCart);

    return updatedCart;
};

// Update quantity
export const updateCartQuantity = (id, qty) => {
    const cart = readCart();

    const updatedCart = cart.map(item =>
        item.id === String(id)
            ? { ...item, qty: Math.max(1, qty) }
            : item
    );

    saveCart(updatedCart);

    return updatedCart;
};

// Clear guest cart
export const clearCart = () => {
    localStorage.removeItem(CART_KEY);
};
