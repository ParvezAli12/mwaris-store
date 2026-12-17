import Link from "next/link";
import { ChatIcon } from "@/components/ui/Icons";

export default function HelpBanner() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const href = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hi, I need help choosing an accessory for my phone.")}`
    : "/contact";

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="reveal relative overflow-hidden rounded-3xl bg-chrome px-6 py-10 text-chrome-fg sm:px-10">
        <div aria-hidden="true" className="absolute -right-8 top-0 h-full w-24 -skew-x-[28deg] bg-brand/90" />
        <div aria-hidden="true" className="absolute right-24 top-0 h-full w-8 -skew-x-[28deg] bg-brand/40" />
        <div className="relative max-w-xl">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Not sure what fits your phone?</h2>
          <p className="mt-2 text-chrome-muted">
            Tell us your phone model and what you need. We will help you pick the right charger, cable or case.
          </p>
          <Link
            href={href}
            {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-on-brand transition hover:shadow-[0_0_28px_-4px_var(--brand)] hover:brightness-110"
          >
            <ChatIcon className="h-5 w-5" />
            {whatsapp ? "Chat on WhatsApp" : "Contact us"}
          </Link>
        </div>
      </div>
    </section>
  );
}
