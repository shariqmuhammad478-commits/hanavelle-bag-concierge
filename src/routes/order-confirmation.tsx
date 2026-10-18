import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPKR, waLink } from "@/lib/format";

export const Route = createFileRoute("/order-confirmation")({
  head: () => ({ meta: [
    { title: "Thank You | Hanavelle" }, { name: "description", content: "Your Hanavelle order has been received." },
    { property: "og:title", content: "Thank You | Hanavelle" }, { property: "og:description", content: "Your Hanavelle order has been received." },
    { name: "robots", content: "noindex" },
  ] }),
  component: Confirmation,
});

interface Order { id: string; name: string; email: string; city: string; pay: "cod" | "bank"; total: number; items: { name: string; color: string; qty: number }[] }

function Confirmation() {
  const [o, setO] = useState<Order | null>(null);
  useEffect(() => { try { setO(JSON.parse(sessionStorage.getItem("hanavelle-last-order") || "null")); } catch { /* ignore */ } }, []);
  return (
    <div className="container-lux grid gap-12 py-20 md:grid-cols-12">
      <div className="md:col-span-6">
        <p className="label-caps text-muted-foreground">Order {o?.id ?? "received"}</p>
        <h1 className="display mt-4 text-5xl md:text-6xl">Thank you{o ? `, ${o.name.split(" ")[0]}` : ""}.</h1>
        <p className="mt-5 max-w-md text-[15px] text-muted-foreground">
          {o?.pay === "bank"
            ? "We will message you shortly on WhatsApp with our bank details. Your order ships as soon as payment is confirmed."
            : `Your order is being prepared with care and will be delivered to ${o?.city ?? "you"} within 2 to 6 working days. Please keep the cash amount ready on delivery.`}
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild><Link to="/collections/$slug" params={{ slug: "all" }}>Continue Shopping</Link></Button>
          {o && <Button variant="outline" asChild><a href={waLink(`Hello Hanavelle, I've just placed order ${o.id}.`)} target="_blank" rel="noreferrer">Message us on WhatsApp</a></Button>}
        </div>
      </div>
      {o && (
        <div className="h-fit border bg-surface p-6 md:col-span-5 md:col-start-8">
          <p className="label-caps">Summary</p>
          <ul className="mt-4 space-y-2 text-[14px]">{o.items.map((i) => <li key={i.name + i.color} className="flex justify-between"><span>{i.name} · {i.color}</span><span>× {i.qty}</span></li>)}</ul>
          <p className="mt-4 flex justify-between border-t pt-4"><span>Total</span><span>{formatPKR(o.total)}</span></p>
          <p className="mt-2 text-[12px] text-muted-foreground">A confirmation has been sent to {o.email}.</p>
        </div>
      )}
    </div>
  );
}
