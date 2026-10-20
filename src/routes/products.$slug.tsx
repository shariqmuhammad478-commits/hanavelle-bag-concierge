import { createFileRoute, notFound, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Truck, Banknote, RefreshCw, ShieldCheck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ProductCard, Stars } from "@/components/site/ProductCard";
import { QtyStepper } from "@/components/site/CartDrawer";
import { WhatsAppIcon } from "@/components/site/Concierge";
import { getProduct, products } from "@/data/products";
import { useCart } from "@/context/cart";
import { formatPKR, FREE_SHIPPING_THRESHOLD, SITE_URL, waLink } from "@/lib/format";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return { name: p.name, description: p.description, slug: p.slug };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product unavailable | Hanavelle" }, { name: "robots", content: "noindex" }] };
    const p = getProduct(loaderData.slug)!;
    return {
      meta: [
        { title: `${p.name} — ${p.material} ${p.type} | Hanavelle` },
        { name: "description", content: p.description },
        { property: "og:title", content: `${p.name} | Hanavelle` },
        { property: "og:description", content: p.description },
        { property: "og:type", content: "product" },
      ],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.description,
          brand: { "@type": "Brand", name: "Hanavelle" }, material: p.material,
          aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewCount },
          offers: { "@type": "Offer", priceCurrency: "PKR", price: p.price, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock", url: `${SITE_URL}/products/${p.slug}` },
        }),
      }],
    };
  },
  component: ProductPage,
});

const reviews = [
  { name: "Sara M.", city: "Karachi", rating: 5, title: "Worth every rupee", body: "The leather is thick and soft at the same time. Stitching is perfect and the hardware feels substantial." },
  { name: "Amna T.", city: "Lahore", rating: 5, title: "Exactly as pictured", body: "Colour is true to the photographs. Packaging was beautiful, arrived in three days." },
  { name: "Rabia Q.", city: "Islamabad", rating: 4, title: "Elegant and practical", body: "Fits more than I expected. I would love one more interior pocket, but otherwise flawless." },
];

function ProductPage() {
  const { slug } = Route.useParams();
  const p = getProduct(slug)!;
  const { add } = useCart();
  const navigate = useNavigate();
  const [img, setImg] = useState(0);
  const [color, setColor] = useState(p.colors[0]!.name);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [showBar, setShowBar] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  useEffect(() => { setImg(0); setColor(p.colors[0]!.name); setQty(1); }, [p]);
  useEffect(() => {
    const el = ctaRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => e && setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el); return () => io.disconnect();
  }, [p]);

  const url = `${SITE_URL}/products/${p.slug}`;
  const related = products.filter((x) => x.id !== p.id && x.type === p.type).concat(products.filter((x) => x.id !== p.id && x.type !== p.type)).slice(0, 4);
  const complete = products.filter((x) => x.id !== p.id && x.type !== p.type && (x.type === "Clutch" || x.type === "Mini" || x.type === "Tote")).slice(0, 4);
  const d = new Date(); const from = new Date(d.getTime() + 2 * 864e5); const to = new Date(d.getTime() + 4 * 864e5);
  const fmt = (x: Date) => `${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][x.getDay()]} ${x.getDate()} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][x.getMonth()]}`;
  const breakdown = [5, 4, 3, 2, 1].map((s) => ({ s, pct: s === 5 ? 82 : s === 4 ? 14 : s === 3 ? 4 : 0 }));

  return (
    <>
      <div className="container-lux grid gap-10 py-8 md:py-12 lg:grid-cols-12 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="grid gap-4 md:grid-cols-[72px_minmax(0,1fr)]">
            <div className="order-2 flex gap-3 md:order-1 md:flex-col" role="tablist" aria-label="Product images">
              {p.images.map((src, i) => (
                <button key={i} role="tab" aria-selected={img === i} aria-label={`View image ${i + 1}`} onClick={() => setImg(i)}
                  className={`aspect-[4/5] w-16 overflow-hidden border md:w-full ${img === i ? "border-foreground" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={src} alt="" width={160} height={200} loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="relative order-1 aspect-[4/5] cursor-zoom-in overflow-hidden bg-surface-alt md:order-2"
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
              onMouseLeave={() => setZoom(null)}
              onTouchStart={(e) => (touch.current = e.touches[0]!.clientX)}
              onTouchEnd={(e) => { const dx = e.changedTouches[0]!.clientX - touch.current; if (Math.abs(dx) > 40) setImg((v) => (v + (dx < 0 ? 1 : -1) + p.images.length) % p.images.length); }}>
              <img key={img} src={p.images[img]} alt={`${p.name} in ${color}, view ${img + 1}`} width={1024} height={1280}
                className="animate-fade-up h-full w-full object-cover transition-transform duration-300 ease-out"
                style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 md:hidden">
                {p.images.map((_, i) => <span key={i} className={`h-px w-6 ${i === img ? "bg-foreground" : "bg-foreground/25"}`} />)}
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground">
              <Link to="/">Home</Link> / <Link to="/collections/$slug" params={{ slug: "all" }}>Bags</Link> / <span className="text-foreground">{p.name}</span>
            </nav>
            <h1 className="display mt-5 text-4xl md:text-5xl">{p.name}</h1>
            <a href="#reviews" className="mt-3 flex items-center gap-2 text-[13px] text-muted-foreground"><Stars rating={p.rating} /> {p.rating} · {p.reviewCount} reviews</a>
            <div className="mt-5 flex items-baseline gap-3">
              <p className="text-xl">{formatPKR(p.price)}</p>
              {p.compareAtPrice && <p className="text-[15px] text-muted-foreground line-through">{formatPKR(p.compareAtPrice)}</p>}
            </div>
            <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>

            <div className="mt-8">
              <p className="label-caps">Colour: <span className="text-muted-foreground">{color}</span></p>
              <div className="mt-3 flex gap-3" role="radiogroup" aria-label="Colour">
                {p.colors.map((c) => (
                  <button key={c.name} role="radio" aria-checked={color === c.name} aria-label={c.name} onClick={() => setColor(c.name)}
                    className={`size-9 rounded-full border p-1 ${color === c.name ? "border-foreground" : "border-border"}`}>
                    <span className="block size-full rounded-full" style={{ background: c.hex }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <QtyStepper value={qty} label={p.name} onChange={(n) => setQty(Math.max(1, Math.min(p.stock, n)))} />
              {p.stock <= 5 && <p className="text-[13px] text-primary">Only {p.stock} left in stock</p>}
            </div>

            <div ref={ctaRef} className="mt-6 grid gap-3">
              <Button size="lg" onClick={() => add(p.slug, color, qty)}>Add to Bag — {formatPKR(p.price * qty)}</Button>
              <Button size="lg" variant="outline" onClick={() => { add(p.slug, color, qty); navigate({ to: "/checkout" }); }}>Buy Now</Button>
              <a href={waLink(`Hello Hanavelle, I'd like to order the ${p.name} in ${color} (qty ${qty}). ${url}`)} target="_blank" rel="noreferrer"
                className="label-caps flex h-12 items-center justify-center gap-2 text-[12px] hover:text-primary">
                <WhatsAppIcon className="size-4" /> Order on WhatsApp
              </a>
            </div>

            <p className="mt-4 text-[13px] text-muted-foreground">Order today for estimated delivery {fmt(from)} – {fmt(to)}.</p>

            <ul className="mt-6 grid grid-cols-2 gap-4 border-y py-6 text-[13px]">
              <li className="flex gap-3"><Truck className="size-4 shrink-0" strokeWidth={1.25} /> Free delivery above {formatPKR(FREE_SHIPPING_THRESHOLD)}</li>
              <li className="flex gap-3"><Banknote className="size-4 shrink-0" strokeWidth={1.25} /> Cash on Delivery</li>
              <li className="flex gap-3"><RefreshCw className="size-4 shrink-0" strokeWidth={1.25} /> 7-day easy exchange</li>
              <li className="flex gap-3"><ShieldCheck className="size-4 shrink-0" strokeWidth={1.25} /> Authenticity guaranteed</li>
            </ul>

            <Accordion type="single" collapsible defaultValue="details" className="mt-2">
              <AccordionItem value="details"><AccordionTrigger className="label-caps hover:no-underline">Details and Materials</AccordionTrigger>
                <AccordionContent><ul className="list-disc space-y-1 pl-4 text-[14px] text-muted-foreground">{p.details.map((x) => <li key={x}>{x}</li>)}<li>SKU {p.sku}</li></ul></AccordionContent></AccordionItem>
              <AccordionItem value="dim"><AccordionTrigger className="label-caps hover:no-underline">Dimensions</AccordionTrigger>
                <AccordionContent className="text-[14px] text-muted-foreground">{p.dimensions}</AccordionContent></AccordionItem>
              <AccordionItem value="care"><AccordionTrigger className="label-caps hover:no-underline">Care</AccordionTrigger>
                <AccordionContent className="text-[14px] text-muted-foreground">{p.careInstructions}</AccordionContent></AccordionItem>
              <AccordionItem value="ship"><AccordionTrigger className="label-caps hover:no-underline">Shipping and Returns</AccordionTrigger>
                <AccordionContent className="text-[14px] text-muted-foreground">Delivered across Pakistan in 2 to 6 working days. Complimentary over {formatPKR(FREE_SHIPPING_THRESHOLD)}. Unused pieces may be exchanged within 7 days of delivery.</AccordionContent></AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      {complete.length > 0 && (
        <section className="container-lux py-16">
          <h2 className="display mb-10 text-3xl md:text-4xl">Complete the Look</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">{complete.map((x) => <ProductCard key={x.id} product={x} />)}</div>
        </section>
      )}

      <section id="reviews" className="bg-surface-alt py-16 md:py-24">
        <div className="container-lux grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="display text-3xl md:text-4xl">Client Reviews</h2>
            <p className="mt-4 flex items-center gap-3"><span className="display text-5xl">{p.rating}</span><span><Stars rating={p.rating} /><span className="block text-[13px] text-muted-foreground">{p.reviewCount} reviews</span></span></p>
            <ul className="mt-6 space-y-2">
              {breakdown.map((b) => (
                <li key={b.s} className="grid grid-cols-[24px_minmax(0,1fr)_36px] items-center gap-3 text-[12px]">
                  <span>{b.s}★</span><span className="h-px bg-sand"><span className="block h-px bg-foreground" style={{ width: `${b.pct}%` }} /></span><span className="text-muted-foreground">{b.pct}%</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="divide-y md:col-span-7 md:col-start-6">
            {reviews.map((r) => (
              <li key={r.name} className="py-6 first:pt-0">
                <Stars rating={r.rating} />
                <p className="mt-3 text-[15px] font-medium">{r.title}</p>
                <p className="mt-2 text-[14px] text-muted-foreground">{r.body}</p>
                <p className="mt-3 text-[12px]">{r.name}, {r.city} · <span className="label-caps text-[10px] text-muted-foreground">Verified Buyer</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-lux py-16 md:py-24">
        <h2 className="display mb-10 text-3xl md:text-4xl">You May Also Like</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">{related.map((x) => <ProductCard key={x.id} product={x} />)}</div>
      </section>

      <div className={`fixed inset-x-0 bottom-0 z-30 border-t bg-background px-5 py-3 transition-transform duration-300 lg:hidden ${showBar ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!showBar}>
        <div className="flex items-center gap-4 pr-20">
          <div className="min-w-0 flex-1"><p className="truncate text-[13px]">{p.name}</p><p className="text-[13px] text-muted-foreground">{formatPKR(p.price)}</p></div>
          <Button tabIndex={showBar ? 0 : -1} onClick={() => add(p.slug, color, qty)}>Add to Bag</Button>
        </div>
      </div>
    </>
  );
}
