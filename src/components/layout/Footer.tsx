import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-chrome-line bg-chrome text-chrome-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-display font-bold text-chrome-fg">M. Waris Communication</span>
          <span className="block">Chargers, cables and mobile accessories.</span>
        </p>
        <nav className="flex gap-5" aria-label="Footer">
          <Link href="/about" className="hover:text-chrome-fg">About</Link>
          <Link href="/contact" className="hover:text-chrome-fg">Contact</Link>
          <Link href="/track-order" className="hover:text-chrome-fg">Track order</Link>
        </nav>
      </div>
    </footer>
  );
}
