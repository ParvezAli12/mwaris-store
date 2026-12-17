import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Yellowtail } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const yellowtail = Yellowtail({ variable: "--font-yellowtail", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "M. Waris Communication | Mobile Accessories & More",
  description: "Chargers, cables, earbuds, cases and all your mobile accessories.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${yellowtail.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
