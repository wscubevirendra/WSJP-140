
"use client";

export default function CartSummary({ items }) {

    const subtotal = items.reduce((total, item) => {
        const price = item.discountPrice || item.price;

        return total + price * item.quantity;
    }, 0);

    const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;

    const total = subtotal + shipping;

    return (
        <div className="rounded-xl border border-gray-200 p-6">

            <h2 className="text-xl font-semibold text-gray-900">
                Order Summary
            </h2>

            <div className="mt-6 space-y-4">

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                        Subtotal
                    </span>

                    <span className="font-medium">
                        ₹{subtotal}
                    </span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                        Shipping
                    </span>

                    <span className="font-medium">
                        {shipping === 0 ? "Free" : `₹${shipping}`}
                    </span>
                </div>

                <div className="border-t border-gray-200 pt-4 flex justify-between">
                    <span className="font-semibold">
                        Total
                    </span>

                    <span className="text-xl font-semibold">
                        ₹{total}
                    </span>
                </div>

            </div>

            <button
                disabled={items.length === 0}
                className="mt-7 w-full rounded-lg bg-black py-3 text-white font-medium hover:bg-gray-800 disabled:opacity-50"
            >
                Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
                Shipping is free on orders above ₹999.
            </p>

        </div>
    );
}
