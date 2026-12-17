import Image from "next/image";
import Link from "next/link";
import HeroBackground from "./hero/HeroBackground";
import HeroStage from "./hero/HeroStage";
import MwLogo from "./hero/MwLogo";
import { heroAsset, publicAsset } from "@/lib/heroAssets";
import {
  CartIcon,
  ChevronRightIcon,
  HeadphonesIcon,
  PhoneIcon,
  PlugIcon,
  WatchIcon,
} from "@/components/ui/Icons";

const categories = [
  { label: "Mobile Accessories", href: "/shop/accessories", Icon: PhoneIcon },
  { label: "Earphones & Audio", href: "/shop/earbuds", Icon: HeadphonesIcon },
  { label: "Chargers & Cables", href: "/shop/chargers", Icon: PlugIcon },
  { label: "Smartwatches & More", href: "/shop/accessories", Icon: WatchIcon },
];

export default function Hero() {
  const logo = publicAsset("logo.png") ?? heroAsset("logo.png");

  return (
    <section className="relative isolate overflow-hidden bg-[#0A0A0B] text-white">
      <HeroBackground className="absolute inset-0 h-full w-full" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-16">
        <div>
          <div className="animate-fade-up flex items-center gap-4 sm:gap-6">
            {logo ? (
              <Image src={logo} alt="" width={240} height={180} priority unoptimized={process.env.NODE_ENV === "development"} className="h-20 w-auto sm:h-28" />
            ) : (
              <MwLogo className="h-20 w-auto sm:h-28" />
            )}
            <span aria-hidden="true" className="h-20 w-px bg-white/70 sm:h-28" />
            <h1 className="font-display font-extrabold leading-[0.95] tracking-tight">
              <span className="block text-5xl sm:text-6xl lg:text-7xl">M. Waris</span>
              <span className="block bg-gradient-to-b from-[#FFA03A] to-[#EA580C] bg-clip-text text-4xl text-transparent sm:text-5xl lg:text-6xl">
                Communication
              </span>
            </h1>
          </div>

          <p className="animate-fade-up mt-5 flex items-center gap-4 text-sm tracking-[0.2em] [animation-delay:120ms] sm:text-base">
            <span aria-hidden="true" className="h-px w-8 bg-white/60 sm:w-12" />
            Mobile Accessories &amp; More
            <span aria-hidden="true" className="hidden h-px w-12 bg-white/60 sm:block" />
          </p>

          <ul className="animate-fade-up mt-8 grid grid-cols-2 gap-y-6 [animation-delay:240ms] sm:grid-cols-4">
            {categories.map(({ label, href, Icon }, i) => (
              <li key={label} className={i > 0 ? "sm:border-l sm:border-brand/60" : ""}>
                <Link href={href} className="group flex flex-col items-center gap-2 px-3 text-center text-sm leading-snug">
                  <Icon className="h-9 w-9 transition duration-300 group-hover:-translate-y-1 group-hover:text-brand" />
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="animate-fade-up mt-9 [animation-delay:360ms]">
            <Link
              href="/shop/accessories"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#FFA03A] to-[#EA580C] px-8 py-4 text-lg font-bold text-black transition hover:shadow-[0_0_32px_-4px_var(--brand)] hover:brightness-110 active:scale-95"
            >
              <CartIcon className="h-6 w-6" />
              Shop Now
              <ChevronRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
