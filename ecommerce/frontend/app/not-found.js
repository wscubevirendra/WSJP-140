import Link from "next/link";

// Koi bhi galat URL (ya notFound() call) hone par yeh page dikhega
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-serif text-8xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page isn&apos;t in our collection</h1>
      <p className="mt-2 text-gray-600">The link may be broken or the page may have moved. Browse our kurtis instead.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white">Go home</Link>
        <Link href="/shop" className="rounded-full border border-brand px-6 py-2.5 text-sm font-semibold text-brand">Shop kurtis</Link>
      </div>
    </div>
  );
}
