import { products } from "@/lib/products";

const brands = [...new Set(products.map((p) => p.brand))].sort();

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {[...brands, ...brands].map((b, i) => (
        <li key={`${b}-${i}`} className="flex items-center gap-10 font-display text-2xl font-extrabold text-muted/70">
          <span>{b}</span>
          <span className="h-2 w-2 rounded-full bg-brand" />
        </li>
      ))}
    </ul>
  );
}

export default function BrandStrip() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 pt-10">
        <h2 className="font-display text-lg font-bold">Brands we carry</h2>
      </div>
      <div className="group mt-6 overflow-hidden pb-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
