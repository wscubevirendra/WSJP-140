'use client'
import Image from "next/image";
import Link from "next/link";
import { logo, navLinks } from "@/data/site";
import useAuth from "@/hooks/useAuth";
import useCart from "@/hooks/useCart";

export default function Navbar() {
  const { user, loading } = useAuth();
  const { items } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-brand/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" aria-label="Kurti Cove home">
          <Image src={logo} alt="Kurti Cove" width={140} height={44} className="h-10 w-auto" priority />
        </Link>

        {/* Desktop menu */}
        <nav className="hidden gap-6 text-sm font-medium lg:flex">
          {navLinks.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-brand">{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm font-medium">
          <span>{loading ? "loading..." : user?.name}</span>

          <Link href="/shop" className="hover:text-brand">Shop</Link>
          <Link href="/orders" className="hidden hover:text-brand sm:block">Orders</Link>
          <span className="rounded-full bg-brand px-3 py-1 text-xs text-white">Cart ({items.length || 0})</span>

          {/* Mobile menu: <details> se bina JavaScript ke dropdown */}
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-2xl leading-none">☰</summary>
            <div className="absolute right-0 mt-3 flex w-52 flex-col gap-3 rounded-lg border border-brand/10 bg-white p-4 shadow-lg">
              {navLinks.map((l) => (
                <Link key={l.label} href={l.href}>{l.label}</Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
