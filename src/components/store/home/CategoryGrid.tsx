import Link from "next/link";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { CableArt, CaseArt, ChargerArt, EarbudsArt, MobileArt } from "./CategoryArt";

const tiles = [
  { name: "Chargers", href: "/shop/chargers", Art: ChargerArt, delay: "0s", className: "col-span-2 aspect-[2/1] lg:row-span-2 lg:aspect-auto" },
  { name: "Cables", href: "/shop/cables", Art: CableArt, delay: "-2s", className: "aspect-square" },
  { name: "Earbuds", href: "/shop/earbuds", Art: EarbudsArt, delay: "-4s", className: "aspect-square" },
  { name: "Cases", href: "/shop/cases", Art: CaseArt, delay: "-3s", className: "aspect-square" },
  { name: "Mobiles", href: "/shop/mobiles", Art: MobileArt, delay: "-5s", className: "aspect-square" },
];

export default function CategoryGrid() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-4 pt-14">
      <h2 className="reveal font-display text-2xl font-bold sm:text-3xl">Shop by category</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map(({ name, href, Art, delay, className }) => (
          <Link
            key={name}
            href={href}
            className={`reveal group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-chrome text-chrome-fg transition duration-300 hover:-translate-y-1 hover:shadow-2xl active:scale-[0.98] ${className}`}
          >
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(249,115,22,0.30),transparent_62%)] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
            <div aria-hidden="true" className="absolute -right-5 top-0 h-full w-10 -skew-x-[28deg] bg-brand/15 transition-colors duration-500 group-hover:bg-brand/30" />
            <div aria-hidden="true" className="absolute inset-0 grid place-items-center px-6 pb-14 pt-6">
              <div className="animate-float h-[88%] w-full" style={{ animationDelay: delay, animationDuration: "7s" }}>
                <Art className="h-full w-full transition duration-500 group-hover:-rotate-3 group-hover:scale-110" />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-10">
              <span className="font-display text-lg font-bold">{name}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:bg-brand group-hover:text-on-brand">
                <ChevronRightIcon className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
