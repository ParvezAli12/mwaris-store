import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/store/ProductCard";
import ProductVisual from "@/components/store/ProductVisual";
import { formatPrice } from "@/lib/format";
import { categoryLabels, getProduct, products, relatedProducts, sectionOf } from "@/lib/products";

// Pages with a variable URL part render on the server, so allow a blocking route.
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProduct(slug);
  return { title: p ? `${p.brand} ${p.name} | M. Waris Communication` : "Product" };
}

export default async function ProductPage(props: PageProps<"/product/[slug]">) {
  const { slug } = await props.params;
  const p = getProduct(slug);
  if (!p) notFound();

  const section = sectionOf(p);
  const related = relatedProducts(p);
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsappHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi, I'd like to order: ${p.brand} ${p.name} (${formatPrice(p.price)})`)}`
    : null;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/" className="hover:text-fg">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop/${section.slug}`} className="hover:text-fg">{section.title}</Link>
        <span className="mx-2">/</span>
        <span className="text-fg">{p.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="animate-fade-up">
          <ProductVisual product={p} />
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <p className="text-sm text-muted">{p.brand} · {categoryLabels[p.category]}</p>
          <h1 className="mt-1 font-display text-3xl font-bold leading-tight">{p.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold">{formatPrice(p.price)}</span>
            {p.oldPrice && <span className="text-lg text-muted line-through">{formatPrice(p.oldPrice)}</span>}
          </div>
          <p className={`mt-2 text-sm font-semibold ${p.inStock ? "text-fg" : "text-brand-ink"}`}>
            {p.inStock ? "In stock" : "Out of stock"}
          </p>

          <p className="mt-5 max-w-prose text-muted">{p.description}</p>

          {whatsappHref && p.inStock && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-bold text-on-brand hover:brightness-110"
            >
              Order on WhatsApp
            </a>
          )}

          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-surface text-sm">
            {p.specs.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 px-4 py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related">
          <h2 id="related" className="font-display text-2xl font-bold">More {categoryLabels[p.category].toLowerCase()}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
