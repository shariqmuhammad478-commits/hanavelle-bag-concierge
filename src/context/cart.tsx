import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/data/products";

export interface CartLine { slug: string; color: string; qty: number }
interface CartCtx {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  note: string;
  setNote: (n: string) => void;
  add: (slug: string, color: string, qty?: number) => void;
  update: (slug: string, color: string, qty: number) => void;
  remove: (slug: string, color: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (o: boolean) => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "hanavelle-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<CartLine[]>([]);
  const [note, setNote] = useState("");
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (Array.isArray(s.lines)) setRaw(s.lines);
      if (typeof s.note === "string") setNote(s.note);
    } catch { /* ignore */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ lines: raw, note }));
  }, [raw, note, loaded]);

  const value = useMemo<CartCtx>(() => {
    const lines = raw.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ ...l, product }] : [];
    });
    return {
      lines, note, setNote, open, setOpen,
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal: lines.reduce((a, l) => a + l.qty * l.product.price, 0),
      add: (slug, color, qty = 1) => {
        setRaw((r) => {
          const i = r.findIndex((l) => l.slug === slug && l.color === color);
          if (i >= 0) return r.map((l, j) => (j === i ? { ...l, qty: l.qty + qty } : l));
          return [...r, { slug, color, qty }];
        });
        setOpen(true);
      },
      update: (slug, color, qty) =>
        setRaw((r) => qty <= 0 ? r.filter((l) => !(l.slug === slug && l.color === color))
          : r.map((l) => (l.slug === slug && l.color === color ? { ...l, qty } : l))),
      remove: (slug, color) => setRaw((r) => r.filter((l) => !(l.slug === slug && l.color === color))),
      clear: () => { setRaw([]); setNote(""); },
    };
  }, [raw, note, open]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
