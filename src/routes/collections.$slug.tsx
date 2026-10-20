import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ProductCard } from "@/components/site/ProductCard";
import { getCollection, products, bagTypes, materials } from "@/data/products";
import { formatPKR } from "@/lib/format";

export const Route = createFileRoute("/collections/$slug")({
  validateSearch: (s: Record<string, unknown>): { q?: string } => (typeof s["q"] === "string" ? { q: s["q"] } : {}),
  loader: ({ params }) => {
    const c = getCollection(params.slug);
    if (!c) throw notFound();
    return { slug: c.slug, title: c.title, intro: c.intro };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Hanavelle` },
          { name: "description", content: loaderData.intro },
          { property: "og:title", content: `${loaderData.title} | Hanavelle` },
          { property: "og:description", content: loaderData.intro },
        ]
      : [{ title: "Collection unavailable | Hanavelle" }, { name: "robots", content: "noindex" }],
  }),
  component: CollectionPage,
});

const PRICE_MAX = 60000;
const allColors = Array.from(new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values());

function CollectionPage() {
  const { slug } = Route.useParams();
  const { q } = Route.useSearch();
  const c = getCollection(slug)!;
  const [types, setTypes] = useState<string[]>([]);
  const [mats, setMats] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [max, setMax] = useState(PRICE_MAX);
  const [sort, setSort] = useState("featured");

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const list = useMemo(() => {
    let l = products.filter(c.filter);
    if (q) { const s = q.toLowerCase(); l = l.filter((p) => `${p.name} ${p.type} ${p.material}`.toLowerCase().includes(s)); }
    if (types.length) l = l.filter((p) => types.includes(p.type));
    if (mats.length) l = l.filter((p) => mats.includes(p.material));
    if (colors.length) l = l.filter((p) => p.colors.some((x) => colors.includes(x.name)));
    l = l.filter((p) => p.price <= max);
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [c, q, types, mats, colors, max, sort]);

  const clear = () => { setTypes([]); setMats([]); setColors([]); setMax(PRICE_MAX); };
  const active = types.length + mats.length + colors.length + (max < PRICE_MAX ? 1 : 0);

  const Filters = (
    <div className="space-y-10">
      <fieldset>
        <legend className="label-caps text-muted-foreground">Type</legend>
        <div className="mt-4 space-y-2.5">
          {bagTypes.map((t) => (
            <label key={t.type} className="flex cursor-pointer items-center gap-3 text-[14px]">
              <input type="checkbox" className="size-3.5 accent-[var(--primary)]" checked={types.includes(t.type)} onChange={() => toggle(types, setTypes, t.type)} />{t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label-caps text-muted-foreground">Material</legend>
        <div className="mt-4 space-y-2.5">
          {materials.map((m) => (
            <label key={m.slug} className="flex cursor-pointer items-center gap-3 text-[14px]">
              <input type="checkbox" className="size-3.5 accent-[var(--primary)]" checked={mats.includes(m.label)} onChange={() => toggle(mats, setMats, m.label)} />{m.label}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label-caps text-muted-foreground">Colour</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {allColors.map((col) => (
            <button key={col.name} type="button" aria-pressed={colors.includes(col.name)} aria-label={col.name} title={col.name}
              onClick={() => toggle(colors, setColors, col.name)}
              className={`size-7 rounded-full border p-0.5 ${colors.includes(col.name) ? "border-foreground" : "border-border"}`}>
              <span className="block size-full rounded-full" style={{ background: col.hex }} />
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label-caps text-muted-foreground">Price</legend>
        <label htmlFor="price-max" className="mt-4 block text-[14px]">Up to {formatPKR(max)}</label>
        <input id="price-max" type="range" min={15000} max={PRICE_MAX} step={2500} value={max} onChange={(e) => setMax(+e.target.value)} className="mt-3 w-full accent-[var(--primary)]" />
      </fieldset>
      {active > 0 && <button onClick={clear} className="link-underline text-[13px]">Clear all filters</button>}
    </div>
  );

  return (
    <>
      <section className="border-b bg-surface-alt">
        <div className="container-lux grid items-end gap-8 py-12 md:grid-cols-12 md:py-16">
          <div className="md:col-span-7">
            <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground"><Link to="/">Home</Link> / <span>{c.title}</span></nav>
            <h1 className="display mt-4 text-5xl md:text-6xl">{q ? `Results for “${q}”` : c.title}</h1>
            <p className="mt-4 max-w-md text-[15px] text-muted-foreground">{c.intro}</p>
          </div>
          <div className="hidden aspect-[5/4] overflow-hidden md:col-span-4 md:col-start-9 md:block">
            <img src={c.image} alt="" width={1024} height={1280} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>
      <div className="container-lux py-10 md:py-14">
        <div className="mb-8 flex items-center justify-between gap-4 border-b pb-4">
          <p className="text-[13px] text-muted-foreground">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <button className="label-caps flex items-center gap-2 lg:hidden"><SlidersHorizontal className="size-4" strokeWidth={1.25} /> Filter{active ? ` (${active})` : ""}</button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[88vw] max-w-sm overflow-y-auto bg-background p-6 pt-14">
                <SheetTitle className="label-caps mb-8">Filter</SheetTitle>
                {Filters}
              </SheetContent>
            </Sheet>
            <label htmlFor="sort" className="sr-only">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="border-0 bg-transparent text-[13px] outline-none">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block" aria-label="Filters">{Filters}</aside>
          <div className="lg:col-span-9">
            {list.length === 0 ? (
              <div className="py-20">
                <p className="display text-3xl">Nothing matches just yet.</p>
                <button onClick={clear} className="link-underline mt-6 inline-flex items-center gap-2 text-[13px]"><X className="size-3" /> Clear filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6">
                {list.map((p, i) => <ProductCard key={p.id} product={p} eager={i < 3} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
