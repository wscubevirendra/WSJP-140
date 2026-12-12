import Image from "next/image";
import Link from "next/link";
import { footerCompany, footerHelp, logo, navLinks, paymentIcons } from "@/data/site";
import NewsletterForm from "./NewsletterForm";

function LinkColumn({ title, links }) {
  return (
    <div>
      <h4 className="mb-3 font-semibold text-gold">{title}</h4>
      <ul className="space-y-2 text-sm text-white/80">
        {links.map((l) => (
          <li key={l.label}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

// "Track Order|/orders" jaisi string ko {label, href} object me badalta hai
const toLinks = (arr) => arr.map((s) => ({ label: s.split("|")[0], href: s.split("|")[1] }));

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Image src={logo} alt="Kurti Cove" width={140} height={44} className="h-10 w-auto brightness-0 invert" />
          <p className="mt-4 text-sm text-white/80">Handpicked ethnic wear for every woman. Authentic Indian fashion delivered to your door.</p>
          <div className="mt-4 flex gap-3 text-sm text-white/80">
            {["Instagram", "Facebook", "YouTube", "Twitter"].map((n) => (
              <a key={n} href={`https://${n.toLowerCase()}.com`} target="_blank" rel="noreferrer" className="hover:text-white">{n}</a>
            ))}
          </div>
        </div>
        <LinkColumn title="Explore" links={navLinks} />
        <LinkColumn title="Help" links={toLinks(footerHelp)} />
        <LinkColumn title="Company" links={toLinks(footerCompany)} />
        <div>
          <h4 className="mb-3 font-semibold text-gold">Newsletter</h4>
          <p className="mb-3 text-sm text-white/80">Get special discounts and new arrivals straight to your inbox.</p>
          <NewsletterForm />
          <h4 className="mb-2 mt-6 font-semibold text-gold">We Accept</h4>
          <div className="flex items-center gap-2">
            {paymentIcons.map((p) => (
              <span key={p.name} className="relative h-7 w-11 rounded bg-white">
                <Image src={p.image} alt={p.name} fill sizes="44px" className="object-contain p-1" />
              </span>
            ))}
            <span className="rounded bg-white px-2 py-1 text-xs font-bold text-blue-800">VISA</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">
        <p>© 2025 Kurti Cove. All Rights Reserved.</p>
        <p>kurticove.in is the only official website of Kurti Cove.</p>
      </div>
    </footer>
  );
}
