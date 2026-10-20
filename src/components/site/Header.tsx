import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/context/cart";
import { bagTypes, materials } from "@/data/products";
import featured from "@/assets/about.jpg";

const sw = 1.25;

export function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [mobile, setMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const navCls = "label-caps py-2 text-foreground/90 hover:text-foreground transition-colors";

  return (
    <header className={`sticky top-0 z-40 border-b bg-background transition-[border-color,padding] duration-300 ${scrolled ? "border-border" : "border-transparent"}`}
      onMouseLeave={() => setMega(false)}>
      <div className={`container-lux grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-300 lg:grid-cols-[auto_1fr_auto] lg:gap-10 ${scrolled ? "h-16" : "h-20"}`}>
        <div className="flex items-center lg:hidden">
          <Sheet open={mobile} onOpenChange={setMobile}>
            <SheetTrigger asChild>
              <button aria-label="Open menu" className="-ml-2 p-2"><Menu className="size-5" strokeWidth={sw} /></button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[88vw] max-w-sm border-r bg-background p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-16" aria-label="Mobile">
                {[["New Arrivals", "new-arrivals"], ["All Bags", "all"], ["Bestsellers", "bestsellers"]].map(([l, s]) => (
                  <Link key={s} to="/collections/$slug" params={{ slug: s! }} onClick={() => setMobile(false)}
                    className="display border-b py-4 text-2xl">{l}</Link>
                ))}
                <p className="label-caps mt-8 text-muted-foreground">Shop by Type</p>
                <div className="mt-3 grid grid-cols-2 gap-y-2">
                  {bagTypes.map((t) => (
                    <Link key={t.slug} to="/collections/$slug" params={{ slug: t.slug }} onClick={() => setMobile(false)} className="py-1 text-[15px]">{t.label}</Link>
                  ))}
                </div>
                <p className="label-caps mt-8 text-muted-foreground">Shop by Material</p>
                <div className="mt-3 flex flex-col gap-2">
                  {materials.map((m) => (
                    <Link key={m.slug} to="/collections/$slug" params={{ slug: m.slug }} onClick={() => setMobile(false)} className="py-1 text-[15px]">{m.label}</Link>
                  ))}
                </div>
                <div className="mt-auto flex gap-6 pt-10">
                  <Link to="/pages/$slug" params={{ slug: "about" }} onClick={() => setMobile(false)} className="label-caps">About</Link>
                  <Link to="/pages/$slug" params={{ slug: "contact" }} onClick={() => setMobile(false)} className="label-caps">Contact</Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
          <button aria-label="Search" onClick={() => setSearch(true)} className="p-2"><Search className="size-5" strokeWidth={sw} /></button>
        </div>

        <Link to="/" className="justify-self-center text-[17px] font-normal tracking-[0.42em] lg:justify-self-start md:text-[19px]" aria-label="Hanavelle home">
          HANAVELLE
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <Link to="/collections/$slug" params={{ slug: "new-arrivals" }} className={navCls}>New Arrivals</Link>
          <button className={navCls} aria-expanded={mega} aria-haspopup="true" onMouseEnter={() => setMega(true)} onClick={() => setMega((m) => !m)}>Bags</button>
          <Link to="/collections/$slug" params={{ slug: "crossbody" }} className={navCls} onMouseEnter={() => setMega(true)}>Shop by Type</Link>
          <Link to="/collections/$slug" params={{ slug: "genuine-leather" }} className={navCls} onMouseEnter={() => setMega(true)}>Shop by Material</Link>
          <Link to="/pages/$slug" params={{ slug: "about" }} className={navCls} onMouseEnter={() => setMega(false)}>About</Link>
          <Link to="/pages/$slug" params={{ slug: "contact" }} className={navCls} onMouseEnter={() => setMega(false)}>Contact</Link>
        </nav>

        <div className="flex items-center justify-self-end">
          <button aria-label="Search" onClick={() => setSearch((s) => !s)} className="hidden p-2 lg:block"><Search className="size-5" strokeWidth={sw} /></button>
          <Link to="/pages/$slug" params={{ slug: "account" }} aria-label="Account" className="hidden p-2 sm:block"><User className="size-5" strokeWidth={sw} /></Link>
          <button aria-label={`Open bag, ${count} items`} onClick={() => setOpen(true)} className="relative -mr-2 p-2">
            <ShoppingBag className="size-5" strokeWidth={sw} />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] leading-none text-primary-foreground">{count}</span>
            )}
          </button>
        </div>
      </div>

      {search && (
        <div className="animate-fade-up border-t bg-background">
          <form className="container-lux flex items-center gap-4 py-5" role="search"
            onSubmit={(e) => { e.preventDefault(); setSearch(false); navigate({ to: "/collections/$slug", params: { slug: "all" }, search: { q } }); }}>
            <Search className="size-5 text-muted-foreground" strokeWidth={sw} />
            <label htmlFor="site-search" className="sr-only">Search bags</label>
            <input id="site-search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, type or material"
              className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground" />
            <button type="button" aria-label="Close search" onClick={() => setSearch(false)} className="p-2"><X className="size-5" strokeWidth={sw} /></button>
          </form>
        </div>
      )}

      {mega && (
        <div className="absolute inset-x-0 top-full hidden animate-fade-up border-y bg-background lg:block">
          <div className="container-lux grid grid-cols-12 gap-8 py-10">
            <div className="col-span-3">
              <p className="label-caps text-muted-foreground">Shop by Type</p>
              <ul className="mt-5 space-y-3">
                {bagTypes.map((t) => (
                  <li key={t.slug}><Link to="/collections/$slug" params={{ slug: t.slug }} onClick={() => setMega(false)} className="text-[15px] hover:text-primary">{t.label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-3">
              <p className="label-caps text-muted-foreground">Shop by Material</p>
              <ul className="mt-5 space-y-3">
                {materials.map((m) => (
                  <li key={m.slug}><Link to="/collections/$slug" params={{ slug: m.slug }} onClick={() => setMega(false)} className="text-[15px] hover:text-primary">{m.label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2">
              <p className="label-caps text-muted-foreground">Edits</p>
              <ul className="mt-5 space-y-3">
                <li><Link to="/collections/$slug" params={{ slug: "new-arrivals" }} onClick={() => setMega(false)} className="text-[15px] hover:text-primary">New Arrivals</Link></li>
                <li><Link to="/collections/$slug" params={{ slug: "bestsellers" }} onClick={() => setMega(false)} className="text-[15px] hover:text-primary">Bestsellers</Link></li>
                <li><Link to="/collections/$slug" params={{ slug: "all" }} onClick={() => setMega(false)} className="text-[15px] hover:text-primary">All Bags</Link></li>
              </ul>
            </div>
            <Link to="/collections/$slug" params={{ slug: "all" }} onClick={() => setMega(false)} className="group col-span-4 grid grid-cols-[1fr_1fr] items-end gap-6">
              <div className="aspect-[4/5] overflow-hidden bg-surface-alt">
                <img src={featured} alt="Woman carrying the Noor Crossbody" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="pb-2">
                <p className="label-caps text-muted-foreground">Featured</p>
                <p className="display mt-2 text-3xl">The Launch Collection</p>
                <span className="link-underline mt-4 inline-block text-[13px]">Discover</span>
              </div>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
