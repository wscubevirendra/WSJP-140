"use client";

import Image from "next/image";

export default function CartItem({
    item,
    removeItem,
    updateQuantity
}) {
    const price = item.discountPrice || item.price;

    return (
        <div className="flex gap-5 border-b border-gray-200 py-6">

            {/* Product Image */}
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="96px"
                />
            </div>

            {/* Product Details */}
            <div className="flex flex-1 flex-col justify-between">

                <div>
                    <h3 className="font-medium text-gray-900">
                        {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        ₹{price}
                    </p>
                </div>

                <div className="flex items-center justify-between">

                    {/* Quantity */}
                    <div className="flex items-center border border-gray-300 rounded-md">

                        <button
                            onClick={() =>
                                updateQuantity(
                                    item.id,
                                    item.quantity - 1
                                )
                            }
                            disabled={item.quantity <= 1}
                            className="px-3 py-1 disabled:opacity-40"
                        >
                            -
                        </button>

                        <span className="px-3 text-sm">
                            {item.quantity}
                        </span>

                        <button
                            onClick={() =>
                                updateQuantity(
                                    item.id,
                                    item.quantity + 1
                                )
                            }
                            className="px-3 py-1"
                        >
                            +
                        </button>

                    </div>

                    {/* Remove */}
                    <button
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-red-500 hover:text-red-700"
                    >
                        Remove
                    </button>

                </div>

            </div>

            {/* Item Total */}
            <div className="hidden sm:block font-medium text-gray-900">
                ₹{price * item.quantity}
            </div>

        </div>
    );
}
