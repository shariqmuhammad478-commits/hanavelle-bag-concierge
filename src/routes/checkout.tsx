import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart";
import { formatPKR, shippingFor } from "@/lib/format";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [
    { title: "Checkout | Hanavelle" }, { name: "description", content: "Complete your Hanavelle order with cash on delivery or bank transfer." },
    { property: "og:title", content: "Checkout | Hanavelle" }, { property: "og:description", content: "Secure checkout for Hanavelle." },
    { name: "robots", content: "noindex" },
  ] }),
  component: Checkout,
});

const provinces: Record<string, string[]> = {
  Sindh: ["Karachi", "Hyderabad", "Sukkur", "Larkana"],
  Punjab: ["Lahore", "Faisalabad", "Rawalpindi", "Multan", "Gujranwala", "Sialkot", "Bahawalpur"],
  "Islamabad Capital Territory": ["Islamabad"],
  "Khyber Pakhtunkhwa": ["Peshawar", "Abbottabad", "Mardan", "Swat"],
  Balochistan: ["Quetta", "Gwadar"],
  "Gilgit-Baltistan": ["Gilgit", "Skardu"],
  "Azad Kashmir": ["Muzaffarabad", "Mirpur"],
};

const field = "h-12 w-full border bg-surface px-4 text-[14px] outline-none placeholder:text-muted-foreground focus:border-foreground aria-[invalid=true]:border-destructive";

function Checkout() {
  const { lines, subtotal, clear, note } = useCart();
  const navigate = useNavigate();
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "", province: "Sindh", city: "Karachi", postal: "" });
  const [pay, setPay] = useState<"cod" | "bank">("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const shipping = shippingFor(subtotal);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er["name"] = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er["email"] = "Please enter a valid email.";
    if (!/^(\+92|0)3\d{9}$/.test(f.phone.replace(/[\s-]/g, ""))) er["phone"] = "Use a Pakistani mobile number, e.g. 0300 1234567.";
    if (f.address.trim().length < 8) er["address"] = "Please enter your full street address.";
    setErrors(er);
    if (Object.keys(er).length) return;
    const order = { id: `HNV-${Math.floor(100000 + Math.random() * 900000)}`, name: f.name, email: f.email, city: f.city, pay, total: subtotal + shipping, items: lines.map((l) => ({ name: l.product.name, color: l.color, qty: l.qty })), note };
    sessionStorage.setItem("hanavelle-last-order", JSON.stringify(order));
    clear();
    navigate({ to: "/order-confirmation" });
  };

  if (lines.length === 0) return (
    <div className="container-lux py-24"><h1 className="display text-4xl">Your bag is empty.</h1>
      <Button className="mt-8" asChild><Link to="/collections/$slug" params={{ slug: "all" }}>Continue Shopping</Link></Button></div>
  );

  const Err = ({ k }: { k: string }) => errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-[12px] text-destructive">{errors[k]}</p> : null;
  const a = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <div className="container-lux py-12 md:py-16">
      <h1 className="display text-5xl">Checkout</h1>
      <form noValidate onSubmit={submit} className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          <fieldset className="space-y-4">
            <legend className="label-caps mb-4">Contact</legend>
            <div><label htmlFor="email" className="sr-only">Email</label><input id="email" type="email" placeholder="Email" className={field} value={f.email} onChange={set("email")} {...a("email")} /><Err k="email" /></div>
            <div><label htmlFor="phone" className="sr-only">Mobile number</label><input id="phone" type="tel" placeholder="Mobile number (03XX XXXXXXX)" className={field} value={f.phone} onChange={set("phone")} {...a("phone")} /><Err k="phone" /></div>
          </fieldset>
          <fieldset className="space-y-4">
            <legend className="label-caps mb-4">Shipping Address</legend>
            <div><label htmlFor="name" className="sr-only">Full name</label><input id="name" placeholder="Full name" className={field} value={f.name} onChange={set("name")} {...a("name")} /><Err k="name" /></div>
            <div><label htmlFor="address" className="sr-only">Address</label><input id="address" placeholder="House, street, area" className={field} value={f.address} onChange={set("address")} {...a("address")} /><Err k="address" /></div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div><label htmlFor="province" className="sr-only">Province</label>
                <select id="province" className={field} value={f.province} onChange={(e) => setF({ ...f, province: e.target.value, city: provinces[e.target.value]![0]! })}>
                  {Object.keys(provinces).map((p) => <option key={p}>{p}</option>)}
                </select></div>
              <div><label htmlFor="city" className="sr-only">City</label>
                <select id="city" className={field} value={f.city} onChange={set("city")}>{provinces[f.province]!.map((c) => <option key={c}>{c}</option>)}</select></div>
              <div><label htmlFor="postal" className="sr-only">Postal code (optional)</label><input id="postal" placeholder="Postal code (optional)" className={field} value={f.postal} onChange={set("postal")} /></div>
            </div>
          </fieldset>
          <fieldset>
            <legend className="label-caps mb-4">Payment</legend>
            <div className="divide-y border">
              {([["cod", "Cash on Delivery", "Pay in cash when your order arrives."], ["bank", "Bank Transfer", "Our team will share account details on WhatsApp. Your order ships once payment is confirmed."]] as const).map(([v, l, d]) => (
                <label key={v} className={`flex cursor-pointer gap-4 p-5 ${pay === v ? "bg-surface-alt" : "bg-surface"}`}>
                  <input type="radio" name="pay" value={v} checked={pay === v} onChange={() => setPay(v)} className="mt-1 accent-[var(--primary)]" />
                  <span><span className="block text-[14px]">{l}</span><span className="mt-1 block text-[13px] text-muted-foreground">{d}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="h-fit border bg-surface p-6 lg:col-span-5" aria-label="Order summary">
          <p className="label-caps">Order Summary</p>
          <ul className="mt-5 divide-y">
            {lines.map((l) => (
              <li key={l.slug + l.color} className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-4 py-3">
                <img src={l.product.images[0]} alt={l.product.name} width={56} height={70} className="aspect-[4/5] w-14 object-cover" />
                <div className="min-w-0"><p className="truncate text-[14px]">{l.product.name}</p><p className="text-[12px] text-muted-foreground">{l.color} × {l.qty}</p></div>
                <p className="text-[14px]">{formatPKR(l.qty * l.product.price)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t pt-4 text-[14px]">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPKR(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? "Complimentary" : formatPKR(shipping)}</dd></div>
            <div className="flex justify-between border-t pt-3 text-[16px]"><dt>Total</dt><dd>{formatPKR(subtotal + shipping)}</dd></div>
          </dl>
          <Button type="submit" size="lg" className="mt-6 w-full">Place Order</Button>
        </aside>
      </form>
    </div>
  );
}
