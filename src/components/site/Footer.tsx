import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";

const col = (title: string, items: [string, string, "c" | "p"][]) => (
  <div>
    <p className="label-caps text-ink-foreground/60">{title}</p>
    <ul className="mt-5 space-y-3 text-[14px]">
      {items.map(([label, slug, kind]) => (
        <li key={label}>
          {kind === "c" ? (
            <Link to="/collections/$slug" params={{ slug }} className="hover:text-surface">{label}</Link>
          ) : (
            <Link to="/pages/$slug" params={{ slug }} className="hover:text-surface">{label}</Link>
          )}
        </li>
      ))}
    </ul>
  </div>
);

function TikTok() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.25} aria-hidden>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.3 4.4 5 4.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PayMark = ({ children }: { children: string }) => (
  <span className="label-caps border border-ink-foreground/25 px-2.5 py-1.5 text-[10px] text-ink-foreground/80">{children}</span>
);

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground/85">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <p className="text-[19px] tracking-[0.42em] text-ink-foreground">HANAVELLE</p>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed">
            Considered handbags for the woman who knows exactly who she is. Designed to be carried for years, not seasons.
          </p>
          <div className="mt-6 flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Hanavelle on Instagram" className="hover:text-surface"><Instagram className="size-[18px]" strokeWidth={1.25} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Hanavelle on Facebook" className="hover:text-surface"><Facebook className="size-[18px]" strokeWidth={1.25} /></a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="Hanavelle on TikTok" className="hover:text-surface"><TikTok /></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 md:col-span-8 md:grid-cols-3">
          {col("Shop", [["New Arrivals", "new-arrivals", "c"], ["All Bags", "all", "c"], ["Crossbody", "crossbody", "c"], ["Totes", "tote", "c"], ["Clutches", "clutches", "c"], ["Mini Bags", "mini-bags", "c"]])}
          {col("Customer Care", [["Shipping", "shipping", "p"], ["Returns and Exchanges", "returns", "p"], ["Care Guide", "care", "p"], ["Size and Dimensions", "dimensions", "p"], ["FAQs", "faqs", "p"]])}
          {col("Company", [["About", "about", "p"], ["Craftsmanship", "craftsmanship", "p"], ["Contact", "contact", "p"], ["Terms", "terms", "p"], ["Privacy", "privacy", "p"]])}
        </div>
      </div>
      <div className="border-t border-ink-foreground/15">
        <div className="container-lux flex flex-col gap-4 py-6 text-[12px] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Hanavelle. All rights reserved.</p>
          <div className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
            <PayMark>Visa</PayMark><PayMark>Mastercard</PayMark><PayMark>Cash on Delivery</PayMark><PayMark>Bank Transfer</PayMark>
          </div>
        </div>
      </div>
    </footer>
  );
}
