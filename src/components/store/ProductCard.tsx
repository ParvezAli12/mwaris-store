import Link from "next/link";
import ProductVisual from "./ProductVisual";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

export default function ProductCard({ product: p }: { product: Product }) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <Link
      href={`/product/${p.slug}`}
      className="reveal group flex flex-col rounded-2xl border border-line bg-surface p-3 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg active:scale-[0.98]"
    >
      <div className="relative">
        <ProductVisual product={p} />
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-brand px-2.5 py-0.5 text-xs font-bold text-on-brand">
            -{discount}%
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
        <p className="text-xs text-muted">{p.brand}</p>
        <h3 className="mt-0.5 font-display text-base font-bold leading-snug">{p.name}</h3>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="font-display text-lg font-extrabold">{formatPrice(p.price)}</span>
          {p.oldPrice && (
            <span className="text-sm text-muted line-through">{formatPrice(p.oldPrice)}</span>
          )}
        </div>
        {!p.inStock && <p className="mt-1 text-xs font-semibold text-brand-ink">Out of stock</p>}
      </div>
    </Link>
  );
}
