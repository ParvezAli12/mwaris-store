import { CashIcon, ChatIcon, ShieldIcon } from "@/components/ui/Icons";

// Edit this wording to match the store's real policies.
const items = [
  { icon: CashIcon, title: "Cash on delivery", text: "Pay when your order arrives." },
  { icon: ChatIcon, title: "Order on WhatsApp", text: "Message us and we handle the rest." },
  { icon: ShieldIcon, title: "Trusted brands", text: "Chargers, cables and audio from known names." },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-line bg-surface">
      <ul className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="reveal flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-ink">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display font-bold">{title}</p>
              <p className="text-sm text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
