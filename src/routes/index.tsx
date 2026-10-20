import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard, Stars } from "@/components/site/ProductCard";
import { products, bagTypes, materials, collections } from "@/data/products";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import craft from "@/assets/craft.jpg";
import detail from "@/assets/detail.jpg";
import bag3 from "@/assets/bag-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hanavelle — The Launch Collection | Luxury Handbags in Pakistan" },
      { name: "description", content: "Discover Hanavelle: full-grain leather totes, crossbodies and clutches, hand-finished and delivered across Pakistan with cash on delivery." },
      { property: "og:title", content: "Hanavelle — The Launch Collection" },
      { property: "og:description", content: "Quiet luxury handbags, hand-finished and delivered across Pakistan." },
    ],
  }),
  component: Index,
});

function SectionHead({ label, title, link }: { label: string; title: string; link?: { to: string; text: string } }) {
  return (
    <div className="mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 md:mb-14">
      <div>
        <p className="label-caps text-muted-foreground">{label}</p>
        <h2 className="display mt-3 text-4xl md:text-5xl">{title}</h2>
      </div>
      {link && (
        <Link to="/collections/$slug" params={{ slug: link.to }} className="link-underline text-[13px]">{link.text}</Link>
      )}
    </div>
  );
}

const testimonials = [
  { quote: "The leather is extraordinary. Three months of daily use and the Amara only looks better.", name: "Ayesha R.", city: "Karachi" },
  { quote: "Delivered to Islamabad in two days, beautifully wrapped. It felt like opening something from Paris.", name: "Mariam K.", city: "Islamabad" },
  { quote: "I bought the Noor for my sister's wedding and have worn it nearly every day since.", name: "Zainab H.", city: "Lahore" },
  { quote: "Finally a Pakistani brand that gets quiet luxury right. Understated, beautifully made.", name: "Fatima S.", city: "Lahore" },
  { quote: "The exchange was effortless. The team on WhatsApp was gracious and quick.", name: "Hina A.", city: "Karachi" },
];

function Index() {
  const best = products.filter((p) => p.badges.includes("Bestseller")).concat(products.filter((p) => !p.badges.includes("Bestseller"))).slice(0, 8);
  const typeImg = (slug: string) => collections.find((c) => c.slug === slug)!.image;
  const [t, setT] = useState(0);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  return (
    <>
      {/* Hero */}
      <section className="relative h-[calc(100svh-116px)] min-h-[560px] overflow-hidden bg-surface-alt">
        <img src={hero} alt="Woman in cream linen carrying a woven cognac leather shoulder bag" width={1920} height={1152} fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
        <div className="hero-scrim absolute inset-0" />
        <div className="container-lux relative flex h-full items-end pb-16 md:items-center md:pb-0">
          <div className="max-w-xl animate-fade-up text-surface">
            <p className="label-caps">The Launch Collection</p>
            <h1 className="display mt-5 text-5xl md:text-7xl">Carried with intention.</h1>
            <p className="mt-5 max-w-md text-[16px] font-light leading-relaxed text-surface/90">
              Full-grain leathers, hand-finished edges and hardware made to last. Handbags for the life you are building.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-8">
              <Button variant="hero" size="lg" asChild><Link to="/collections/$slug" params={{ slug: "all" }}>Shop the Collection</Link></Button>
              <Link to="/pages/$slug" params={{ slug: "craftsmanship" }} className="link-underline text-[13px] tracking-[0.06em]">Discover our craft</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="container-lux py-20 md:py-28">
        <SectionHead label="Most loved" title="Best Sellers" link={{ to: "bestsellers", text: "View All" }} />
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-14 md:overflow-visible md:px-0 lg:grid-cols-4">
          {best.map((p) => (
            <div key={p.id} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-auto"><ProductCard product={p} /></div>
          ))}
        </div>
      </section>

      {/* Shop by type */}
      <section className="bg-surface-alt py-20 md:py-28">
        <div className="container-lux">
          <SectionHead label="Shop by type" title="Find your silhouette" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
            {bagTypes.map((t, i) => {
              const span = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"][i];
              const aspect = i === 0 ? "aspect-[4/5] md:aspect-auto md:h-full" : "aspect-[4/5] md:aspect-[5/4]";
              return (
                <Link key={t.slug} to="/collections/$slug" params={{ slug: t.slug }} className={`group relative overflow-hidden bg-sand ${span} ${i === 0 ? "col-span-2" : ""}`}>
                  <div className={aspect}>
                    <img src={typeImg(t.slug)} alt={`${t.label} bags`} loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-7">
                    <span className="display bg-background/90 px-3 py-1.5 text-2xl md:text-3xl">{t.label}</span>
                    <ArrowRight className="size-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" strokeWidth={1.25} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shop by material */}
      <section className="container-lux py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label-caps text-muted-foreground">Shop by material</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Chosen for touch, made for time.</h2>
          </div>
          <ul className="divide-y border-y md:col-span-7 md:col-start-6">
            {materials.map((m, i) => (
              <li key={m.slug}>
                <Link to="/collections/$slug" params={{ slug: m.slug }} className="group grid grid-cols-[40px_minmax(0,1fr)_auto] items-baseline gap-4 py-6">
                  <span className="text-[12px] text-muted-foreground">0{i + 1}</span>
                  <span>
                    <span className="display block text-2xl transition-colors group-hover:text-primary md:text-3xl">{m.label}</span>
                    <span className="mt-1 block text-[14px] text-muted-foreground">{m.descriptor}</span>
                  </span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.25} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="bg-surface">
        <div className="container-lux grid items-center gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="aspect-[4/5] overflow-hidden md:col-span-6">
            <img src={about} alt="A woman seated in a sunlit café wearing a black Hanavelle crossbody" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="label-caps text-muted-foreground">About Hanavelle</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">For the woman who no longer needs to announce herself.</h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
              <p>Hanavelle began with a simple question: why should a Pakistani woman look abroad for a bag worthy of her? We design for the doctor in Karachi, the founder in Lahore, the architect in Islamabad. Women whose days move between meetings, family and celebration.</p>
              <p>Our pieces are deliberately restrained. No loud logos, no passing trends. Just honest materials, careful proportions and the confidence that comes from carrying something made well.</p>
            </div>
            <Link to="/pages/$slug" params={{ slug: "about" }} className="link-underline mt-8 inline-block text-[13px]">Read our story</Link>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="container-lux py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label-caps text-muted-foreground">Our craftsmanship</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">Slow hands. Lasting things.</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Each bag passes through the hands of skilled artisans: leather selected hide by hide, edges painted and burnished in layers, stitches set with waxed thread, and hardware tested before it is fitted. Every finished piece is inspected before it leaves our studio.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-7 md:gap-6">
            <div className="aspect-[4/5] overflow-hidden"><img src={craft} alt="Artisan hand-stitching cognac leather with waxed thread" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" /></div>
            <div className="mt-12 aspect-[4/5] overflow-hidden md:mt-24"><img src={detail} alt="Brushed gold turn-lock on cognac leather" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" /></div>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-8 border-t pt-10 md:grid-cols-4">
          {[
            ["Ethically Sourced Leather", "Hides from tanneries we visit and trust."],
            ["Hand-Stitched Detail", "Waxed thread, set by hand where it matters."],
            ["Quality Inspected", "Every piece checked before dispatch."],
            ["12-Month Care Promise", "Complimentary repairs on hardware and stitching."],
          ].map(([t, d]) => (
            <div key={t}><p className="text-[14px] font-medium">{t}</p><p className="mt-2 text-[13px] text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface-alt py-20 md:py-28" aria-roledescription="carousel" aria-label="Client testimonials">
        <div className="container-lux grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label-caps text-muted-foreground">In their words</p>
            <div className="mt-8 flex gap-2">
              <button aria-label="Previous testimonial" onClick={() => setT((v) => (v - 1 + testimonials.length) % testimonials.length)} className="grid size-11 place-items-center border border-foreground/30 hover:border-foreground"><ChevronLeft className="size-4" strokeWidth={1.25} /></button>
              <button aria-label="Next testimonial" onClick={() => setT((v) => (v + 1) % testimonials.length)} className="grid size-11 place-items-center border border-foreground/30 hover:border-foreground"><ChevronRight className="size-4" strokeWidth={1.25} /></button>
            </div>
            <p className="mt-4 text-[12px] text-muted-foreground">{t + 1} / {testimonials.length}</p>
          </div>
          <figure key={t} className="animate-fade-up md:col-span-8" aria-live="polite">
            <Stars rating={5} size={14} />
            <blockquote className="display mt-6 text-3xl md:text-[44px] md:leading-[1.15]">“{testimonials[t]!.quote}”</blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center gap-4 text-[13px]">
              <span>{testimonials[t]!.name}, {testimonials[t]!.city}</span>
              <span className="label-caps border border-foreground/30 px-2 py-1 text-[10px]">Verified Buyer</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-lux grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="hidden aspect-[4/5] overflow-hidden md:col-span-3 md:block">
          <img src={bag3} alt="Seher Tote in ivory leather" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" />
        </div>
        <div className="md:col-span-7 md:col-start-5 md:self-center">
          <p className="label-caps text-muted-foreground">The Hanavelle Letter</p>
          <h2 className="display mt-4 text-4xl md:text-5xl">First to know, first to carry.</h2>
          <p className="mt-4 text-[15px] text-muted-foreground">Early access to new collections, private previews and care notes. Never more than twice a month.</p>
          {state === "done" ? (
            <p className="mt-8 border-l-2 border-primary pl-4 text-[15px]" role="status">Thank you. You are on the list, and your first letter is on its way.</p>
          ) : (
            <form noValidate className="mt-8" onSubmit={(e) => { e.preventDefault(); setState(/^\S+@\S+\.\S+$/.test(email) ? "done" : "error"); }}>
              <div className="flex border-b border-foreground">
                <label htmlFor="nl-email" className="sr-only">Email address</label>
                <input id="nl-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} placeholder="Your email address"
                  aria-invalid={state === "error"} aria-describedby="nl-err"
                  className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground" />
                <button type="submit" className="label-caps px-2 hover:text-primary">Subscribe</button>
              </div>
              <p id="nl-err" className="mt-2 min-h-5 text-[13px] text-destructive">{state === "error" ? "Please enter a valid email address." : ""}</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
