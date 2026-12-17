import Hero from "@/components/store/Hero";
import TrustStrip from "@/components/store/home/TrustStrip";
import CategoryGrid from "@/components/store/home/CategoryGrid";
import ProductRow from "@/components/store/home/ProductRow";
import HelpBanner from "@/components/store/home/HelpBanner";
import BrandStrip from "@/components/store/home/BrandStrip";
import { products } from "@/lib/products";

const deals = products.filter((p) => p.oldPrice).slice(0, 4);
const popular = products
  .filter((p) => p.category !== "mobiles" && !p.oldPrice && p.inStock)
  .slice(0, 4);

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryGrid />
      <ProductRow title="Hot deals" href="/deals" products={deals} dark />
      <ProductRow title="Popular accessories" href="/shop/accessories" products={popular} />
      <HelpBanner />
      <BrandStrip />
    </>
  );
}
