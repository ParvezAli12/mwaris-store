"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { CartIcon, MenuIcon, SearchIcon } from "@/components/ui/Icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop/accessories", label: "Accessories" },
  { href: "/shop/mobiles", label: "Mobiles" },
  { href: "/deals", label: "Deals" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const iconBtn =
  "grid h-9 w-9 place-items-center rounded-full text-chrome-fg hover:bg-white/10";

export default function Header({ logoSrc }: { logoSrc?: string | null }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-chrome-line bg-chrome text-chrome-fg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-3" aria-label="M. Waris Communication home">
          {logoSrc ? (
            <Image
              src={logoSrc}
              alt=""
              width={240}
              height={140}
              priority
              unoptimized={process.env.NODE_ENV === "development"}
              className="h-12 w-auto"
            />
          ) : (
            <>
              <span className="font-display text-2xl font-extrabold italic text-brand">MW</span>
              <span className="hidden h-7 w-px bg-chrome-line sm:block" />
              <span className="font-display leading-tight">
                <span className="block text-sm font-bold">M. Waris</span>
                <span className="block text-xs font-semibold text-brand">Communication</span>
              </span>
            </>
          )}
        </Link>

        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`border-b-2 py-5 font-medium ${
                isActive(l.href)
                  ? "border-brand text-brand"
                  : "border-transparent text-chrome-muted hover:text-chrome-fg"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" aria-label="Search" className={iconBtn}>
            <SearchIcon className="h-5 w-5" />
          </button>
          <Link href="/cart" aria-label="Cart" className={iconBtn}>
            <CartIcon className="h-5 w-5" />
          </Link>
          <ThemeToggle />
          <details className="relative md:hidden">
            <summary aria-label="Menu" className={`${iconBtn} cursor-pointer list-none`}>
              <MenuIcon className="h-5 w-5" />
            </summary>
            <div className="absolute right-0 mt-2 w-48 rounded-xl border border-chrome-line bg-chrome p-2 shadow-xl">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`block rounded-lg px-3 py-2 text-sm ${
                    isActive(l.href) ? "text-brand" : "text-chrome-fg hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
