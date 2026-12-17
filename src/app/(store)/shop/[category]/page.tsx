import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopGrid from "@/components/store/ShopGrid";
import { productsForSection, shopSections } from "@/lib/products";

// Pages with a variable URL part render on the server, so allow a blocking route.
export const instant = false;

export function generateStaticParams() {
  return Object.keys(shopSections).map((category) => ({ category }));
}

export async function generateMetadata(props: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await props.params;
  const section = shopSections[category];
  return { title: section ? `${section.title} | M. Waris Communication` : "Shop" };
}

export default async function ShopPage(props: PageProps<"/shop/[category]">) {
  const { category } = await props.params;
  const section = shopSections[category];
  if (!section) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold">{section.title}</h1>
      <div className="mt-6">
        <ShopGrid products={productsForSection(section)} categories={section.categories} />
      </div>
    </div>
  );
}
