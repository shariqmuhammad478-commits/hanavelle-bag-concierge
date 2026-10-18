import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FreeShippingBar, QtyStepper } from "@/components/site/CartDrawer";
import { ProductCard } from "@/components/site/ProductCard";
import { useCart } from "@/context/cart";
import { products } from "@/data/products";
import { formatPKR, shippingFor } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [
    { title: "Your Bag | Hanavelle" }, { name: "description", content: "Review the pieces in your Hanavelle bag." },
    { property: "og:title", content: "Your Bag | Hanavelle" }, { property: "og:description", content: "Review the pieces in your Hanavelle bag." },
    { name: "robots", content: "noindex" },
  ] }),
  component: CartPage,
});

export const PROMO = { code: "WELCOME10", pct: 10 };

function CartPage() {
  const { lines, subtotal, update, remove, note, setNote } = useCart();
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [err, setErr] = useState("");
  const discount = applied ? Math.round(subtotal * PROMO.pct / 100) : 0;
  const shipping = shippingFor(subtotal);

  if (lines.length === 0) {
    return (
      <div className="container-lux py-20">
        <h1 className="display text-5xl">Your bag is empty.</h1>
        <p className="mt-4 text-muted-foreground">A few pieces to begin with.</p>
        <Button className="mt-8" asChild><Link to="/collections/$slug" params={{ slug: "all" }}>Continue Shopping</Link></Button>
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
          {products.filter((p) => p.badges.includes("Bestseller")).slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="container-lux py-12 md:py-16">
      <h1 className="display text-5xl">Your Bag</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="label-caps hidden grid-cols-[minmax(0,1fr)_140px_120px] border-b pb-3 text-muted-foreground md:grid"><span>Product</span><span>Quantity</span><span className="text-right">Total</span></div>
          <ul className="divide-y border-b">
            {lines.map((l) => (
              <li key={l.slug + l.color} className="grid grid-cols-[96px_minmax(0,1fr)] gap-5 py-6 md:grid-cols-[96px_minmax(0,1fr)_140px_120px] md:items-center">
                <img src={l.product.images[0]} alt={l.product.name} width={96} height={120} className="aspect-[4/5] w-24 bg-surface-alt object-cover" />
                <div className="min-w-0">
                  <Link to="/products/$slug" params={{ slug: l.slug }} className="text-[15px]">{l.product.name}</Link>
                  <p className="text-[13px] text-muted-foreground">{l.color} · {formatPKR(l.product.price)}</p>
                  <button onClick={() => remove(l.slug, l.color)} className="mt-2 text-[12px] text-muted-foreground underline underline-offset-4">Remove</button>
                  <div className="mt-3 flex items-center justify-between md:hidden">
                    <QtyStepper value={l.qty} label={l.product.name} onChange={(n) => update(l.slug, l.color, n)} />
                    <span>{formatPKR(l.qty * l.product.price)}</span>
                  </div>
                </div>
                <div className="hidden md:block"><QtyStepper value={l.qty} label={l.product.name} onChange={(n) => update(l.slug, l.color, n)} /></div>
                <p className="hidden text-right md:block">{formatPKR(l.qty * l.product.price)}</p>
              </li>
            ))}
          </ul>
          <label htmlFor="cart-note" className="label-caps mt-8 block text-muted-foreground">Order note</label>
          <textarea id="cart-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Gift message or delivery instructions"
            className="mt-2 w-full max-w-lg border bg-surface p-3 text-[14px] outline-none placeholder:text-muted-foreground focus:border-foreground" />
        </div>
        <aside className="h-fit border bg-surface p-6 lg:col-span-4" aria-label="Order summary">
          <p className="label-caps">Order Summary</p>
          <div className="mt-5"><FreeShippingBar subtotal={subtotal} /></div>
          <form className="mt-6 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (code.trim().toUpperCase() === PROMO.code) { setApplied(true); setErr(""); } else { setApplied(false); setErr("This code is not valid."); } }}>
            <label htmlFor="promo" className="sr-only">Promo code</label>
            <input id="promo" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" className="h-11 flex-1 border bg-background px-3 text-[14px] outline-none focus:border-foreground" />
            <Button type="submit" variant="outline">Apply</Button>
          </form>
          {err && <p className="mt-2 text-[12px] text-destructive">{err}</p>}
          {applied && <p className="mt-2 text-[12px] text-success">{PROMO.code} applied.</p>}
          <dl className="mt-6 space-y-2 text-[14px]">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between"><dt>Discount</dt><dd>−{formatPKR(discount)}</dd></div>}
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Complimentary" : formatPKR(shipping)}</dd></div>
            <div className="flex justify-between border-t pt-3 text-[16px]"><dt>Total</dt><dd>{formatPKR(subtotal - discount + shipping)}</dd></div>
          </dl>
          <div className="mt-6 grid gap-2">
            <Button size="lg" asChild><Link to="/checkout">Proceed to Checkout</Link></Button>
            <Link to="/collections/$slug" params={{ slug: "all" }} className="link-underline mx-auto mt-2 text-[13px]">Continue Shopping</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
