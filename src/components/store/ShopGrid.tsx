"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { categoryLabels, type Category, type Product } from "@/lib/products";

const priceRanges = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under Rs 1,000", min: 0, max: 1000 },
  { label: "Rs 1,000 to 3,000", min: 1000, max: 3000 },
  { label: "Rs 3,000 to 10,000", min: 3000, max: 10000 },
  { label: "Over Rs 10,000", min: 10000, max: Infinity },
];

const control = "rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg";

export default function ShopGrid({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [cat, setCat] = useState<Category | "all">("all");
  const [brand, setBrand] = useState("all");
  const [range, setRange] = useState(0);
  const [sort, setSort] = useState("featured");

  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), [products]);

  const shown = useMemo(() => {
    const r = priceRanges[range];
    const list = products.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (brand === "all" || p.brand === brand) &&
        p.price >= r.min &&
        p.price < r.max,
    );
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, cat, brand, range, sort]);

  const clear = () => {
    setCat("all");
    setBrand("all");
    setRange(0);
  };

  return (
    <div>
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {(["all", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                cat === c
                  ? "border-brand bg-brand text-on-brand"
                  : "border-line bg-surface text-fg hover:border-brand"
              }`}
            >
              {c === "all" ? "All" : categoryLabels[c]}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select aria-label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} className={control}>
          <option value="all">All brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <select aria-label="Price" value={range} onChange={(e) => setRange(Number(e.target.value))} className={control}>
          {priceRanges.map((r, i) => (
            <option key={r.label} value={i}>{r.label}</option>
          ))}
        </select>
        <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className={`${control} sm:ml-auto`}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>

      {shown.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {shown.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-line bg-surface p-8 text-center">
          <p className="font-display text-lg font-bold">No products match these filters</p>
          <p className="mt-1 text-sm text-muted">Try a different brand or price range.</p>
          <button type="button" onClick={clear} className="mt-4 rounded-full bg-brand px-5 py-2 text-sm font-bold text-on-brand hover:brightness-110">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
