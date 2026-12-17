import { BoltIcon, HeadphonesIcon, PhoneIcon, PlugIcon } from "@/components/ui/Icons";
import type { Category, Product } from "@/lib/products";

const icons: Record<Category, typeof BoltIcon> = {
  chargers: BoltIcon,
  cables: PlugIcon,
  earbuds: HeadphonesIcon,
  cases: PhoneIcon,
  mobiles: PhoneIcon,
};

// Placeholder until real product photos are added.
export default function ProductVisual({ product }: { product: Product }) {
  const Icon = icons[product.category];
  return (
    <div
      aria-hidden="true"
      className="relative grid aspect-square place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-line to-bg"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.22),transparent_60%)]" />
      <span className="relative grid h-20 w-20 place-items-center rounded-2xl bg-chrome text-brand shadow-[0_10px_30px_-10px_rgba(249,115,22,0.6)] transition duration-300 group-hover:-rotate-3 group-hover:scale-110">
        <Icon className="h-10 w-10" />
      </span>
      <span className="absolute bottom-3 font-display text-xs font-bold tracking-wide text-muted">
        {product.brand}
      </span>
    </div>
  );
}
