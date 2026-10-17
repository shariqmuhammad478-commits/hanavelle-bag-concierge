import { Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { FREE_SHIPPING_THRESHOLD, formatPKR } from "@/lib/format";

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING_THRESHOLD - subtotal;
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div>
      <p className="text-[13px]">
        {left > 0 ? <>You are {formatPKR(left)} away from complimentary delivery.</> : <>Your order qualifies for complimentary delivery.</>}
      </p>
      <div className="mt-3 h-px w-full bg-border" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-px bg-foreground transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function QtyStepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex h-9 items-center border">
      <button type="button" aria-label={`Decrease quantity of ${label}`} onClick={() => onChange(value - 1)} className="grid h-full w-9 place-items-center hover:bg-surface-alt"><Minus className="size-3" strokeWidth={1.25} /></button>
      <span className="w-8 text-center text-[13px]" aria-live="polite">{value}</span>
      <button type="button" aria-label={`Increase quantity of ${label}`} onClick={() => onChange(value + 1)} className="grid h-full w-9 place-items-center hover:bg-surface-alt"><Plus className="size-3" strokeWidth={1.25} /></button>
    </div>
  );
}

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, update, remove, note, setNote, count } = useCart();
  const navigate = useNavigate();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="shadow-drawer flex w-full flex-col gap-0 border-l bg-background p-0 sm:max-w-md">
        <div className="border-b px-6 py-5">
          <SheetTitle className="label-caps font-medium">Your Bag ({count})</SheetTitle>
          <SheetDescription className="sr-only">Items in your shopping bag</SheetDescription>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center px-6">
            <p className="display text-3xl">Your bag is empty.</p>
            <p className="mt-3 text-[14px] text-muted-foreground">Begin with the pieces our clients love most.</p>
            <Button className="mt-8" onClick={() => { setOpen(false); navigate({ to: "/collections/$slug", params: { slug: "bestsellers" } }); }}>Shop Bestsellers</Button>
          </div>
        ) : (
          <>
            <div className="border-b px-6 py-5"><FreeShippingBar subtotal={subtotal} /></div>
            <ul className="flex-1 divide-y overflow-y-auto px-6">
              {lines.map((l) => (
                <li key={l.slug + l.color} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 py-5">
                  <img src={l.product.images[0]} alt={l.product.name} width={80} height={100} className="aspect-[4/5] w-20 bg-surface-alt object-cover" />
                  <div className="min-w-0">
                    <div className="flex justify-between gap-3">
                      <p className="truncate text-[14px]">{l.product.name}</p>
                      <p className="text-[14px]">{formatPKR(l.product.price * l.qty)}</p>
                    </div>
                    <p className="text-[12px] text-muted-foreground">{l.color}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <QtyStepper value={l.qty} label={l.product.name} onChange={(n) => update(l.slug, l.color, n)} />
                      <button onClick={() => remove(l.slug, l.color)} className="text-[12px] text-muted-foreground underline underline-offset-4 hover:text-foreground">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t px-6 py-5">
              <label htmlFor="drawer-note" className="label-caps text-muted-foreground">Order note</label>
              <textarea id="drawer-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Gift message or delivery instructions"
                className="mt-2 w-full resize-none border bg-surface p-3 text-[13px] outline-none placeholder:text-muted-foreground focus:border-foreground" />
              <div className="mt-4 flex justify-between text-[15px]"><span>Subtotal</span><span>{formatPKR(subtotal)}</span></div>
              <p className="mt-1 text-[12px] text-muted-foreground">Shipping calculated at checkout.</p>
              <div className="mt-5 grid gap-2">
                <Button onClick={() => { setOpen(false); navigate({ to: "/checkout" }); }}>Checkout</Button>
                <Button variant="outline" asChild><Link to="/cart" onClick={() => setOpen(false)}>View Cart</Link></Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
