import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { publicAsset } from "@/lib/heroAssets";

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header logoSrc={publicAsset("logo.png")} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
