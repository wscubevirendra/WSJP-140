"use client"; // error.js hamesha client component hota hai

export default function ShopError({ reset }) {
  return (
    <div className="rounded-xl bg-white p-10 text-center">
      <p className="font-semibold">We couldn&apos;t load the products</p>
      <p className="mt-1 text-sm text-gray-600">Check that the API is running, then try again.</p>
      <button onClick={reset} className="mt-4 rounded-full bg-brand px-6 py-2 text-sm text-white">Try again</button>
    </div>
  );
}
