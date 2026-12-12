import Link from "next/link";

export const metadata = { title: "Track order — Kurti Cove" };

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 text-center">
      <h1 className="font-serif text-3xl font-bold text-brand">Your orders</h1>
      <p className="mt-3 text-gray-600">You have no orders yet.</p>
      <Link href="/shop" className="mt-6 inline-block rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white">Start shopping</Link>
    </div>
  );
}
