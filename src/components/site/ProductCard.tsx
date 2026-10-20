import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatPKR } from "@/lib/format";
import { useCart } from "@/context/cart";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { add } = useCart();
  const badge = product.badges[0];
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-alt">
        <Link to="/products/$slug" params={{ slug: product.slug }} className="absolute inset-0" aria-label={product.name}>
          <img src={product.images[0]!} alt={`${product.name} in ${product.colors[0]!.name}`} width={1024} height={1280}
            loading={eager ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0" />
          <img src={product.images[1]!} alt="" aria-hidden width={1024} height={1280} loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100" />
        </Link>
        {badge && (
          <span className="label-caps pointer-events-none absolute left-3 top-3 bg-surface px-2 py-1 text-[10px]">{badge}</span>
        )}
        <button type="button" onClick={() => add(product.slug, product.colors[0]!.name)}
          aria-label={`Quick add ${product.name} to bag`}
          className="label-caps absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center gap-2 bg-surface py-3 text-[10px] opacity-0 transition-all duration-300 ease-out hover:bg-ink hover:text-ink-foreground focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          <Plus className="size-3.5" strokeWidth={1.25} /> Quick Add
        </button>
      </div>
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

export function Stars({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden
          className={i <= Math.round(rating) ? "fill-foreground" : "fill-sand"}>
          <path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.3 6.1 20.5l1.4-6.6-5-4.5 6.6-.7z" />
        </svg>
      ))}
    </span>
  );
}
