"use client";

import { useState } from "react";
import { FiShoppingBag } from "react-icons/fi";


import useCart from "@/hooks/useCart";


export default function AddToCartButton({ product }) {
    const { addItem } = useCart();
    const handleAddToCart = async () => {
        addItem(product);
    };

    return (
        <button
            type="button"
            onClick={handleAddToCart}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
            <FiShoppingBag size={18} />

            {loading ? "Adding..." : "Add to Cart"}
        </button>
    );
}