import Link from "next/link";
import ProductCard from "@/components/store/ProductCard";
import type { Product } from "@/lib/products";

export default function ProductRow({
  title,
  href,
  products,
  dark = false,
}: {
  title: string;
  href: string;
  products: Product[];
  dark?: boolean;
}) {
  return (
    <section className={dark ? "bg-chrome text-chrome-fg" : ""}>
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="reveal flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
          <Link
            href={href}
            className={`text-sm font-semibold hover:underline ${dark ? "text-brand" : "text-brand-ink"}`}
          >
            View all
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
