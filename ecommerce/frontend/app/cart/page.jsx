"use client";
import Link from "next/link";
import useCart from "@/hooks/useCart";
import CartItem from "@/components/CartItem";
import CartSummary from "@/components/CartSummary";

export default function CartPage() {
    const {
        items,
        removeItem,
        updateQuantity,
        totalItems
    } = useCart();

    return (
        <section className="min-h-screen bg-white py-12">

            <div className="mx-auto max-w-7xl px-4">

                {/* Page Header */}
                <div className="mb-10">

                    <h1 className="text-3xl font-serif font-semibold text-brand">
                        Shopping Bag
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        You have {totalItems} items in your bag.
                    </p>

                </div>

                {items.length === 0 ? (

                    /* Empty Cart */
                    <div className="py-20 text-center">

                        <h2 className="text-2xl font-serif font-semibold">
                            Your bag is empty
                        </h2>

                        <p className="mt-3 text-gray-500">
                            Looks like you haven't added anything yet.
                        </p>

                        <Link
                            href="/shop"
                            className="mt-6 inline-block rounded-lg bg-black px-8 py-3 text-white"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    /* Cart Content */
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

                        {/* Cart Items */}
                        <div className="lg:col-span-2">

                            <div className="flex justify-between border-b border-gray-200 pb-4">
                                <h2 className="font-semibold">
                                    Shopping Cart
                                </h2>

                                <span className="text-sm text-gray-500">
                                    {totalItems} Items
                                </span>
                            </div>

                            {items.map((item) => (

                                <CartItem
                                    key={item.id}
                                    item={item}
                                    removeItem={removeItem}
                                    updateQuantity={updateQuantity}
                                />

                            ))}

                            <Link
                                href="/shop"
                                className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
                            >
                                Continue Shopping
                            </Link>

                        </div>

                        {/* Cart Summary */}
                        <div>
                            <CartSummary items={items} />
                        </div>

                    </div>

                )}

            </div>

        </section>
    );
}
