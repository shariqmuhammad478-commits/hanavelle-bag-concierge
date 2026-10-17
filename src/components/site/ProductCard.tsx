import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPKR } from "@/lib/format";
import { useCart } from "@/context/cart";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { add } = useCart();
  const badge = product.badges[0];
  return (
    <article className="group relative">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block" aria-label={product.name}>
        <div className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
          <img src={product.images[0]} alt={`${product.name} in ${product.colors[0].name}`} width={1024} height={1280}
            loading={eager ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0" />
          <img src={product.images[1]} alt="" aria-hidden width={1024} height={1280} loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100" />
          {badge && (
            <span className="label-caps absolute left-3 top-3 bg-surface px-2 py-1 text-[10px] text-foreground">{badge}</span>
          )}
        </div>
      </Link>
      <button type="button" onClick={() => add(product.slug, product.colors[0].name)}
        aria-label={`Quick add ${product.name} to bag`}
        className="label-caps absolute inset-x-3 top-[calc(100%*0)] mt-0 hidden translate-y-2 items-center justify-center gap-2 bg-surface/95 py-3 text-[10px] opacity-0 transition-all duration-300 ease-out hover:bg-ink hover:text-ink-foreground focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:flex"
        style={{ top: "auto", bottom: "calc(100% - (100% * 0) )" }}
      >
        <Plus className="size-3.5" strokeWidth={1.25} /> Quick Add
      </button>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4">
        <h3 className="truncate text-[15px] font-normal">
          <Link to="/products/$slug" params={{ slug: product.slug }}>{product.name}</Link>
        </h3>
        <p className="text-[15px]">{formatPKR(product.price)}</p>
        <p className="text-[13px] text-muted-foreground">{product.material}</p>
        {product.compareAtPrice && (
          <p className="text-[13px] text-muted-foreground line-through">{formatPKR(product.compareAtPrice)}</p>
        )}
      </div>
    </article>
  );
}
