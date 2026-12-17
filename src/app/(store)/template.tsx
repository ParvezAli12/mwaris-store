import type { ReactNode } from "react";

// A template re-mounts on every navigation, so each page animates in when opened.
export default function StoreTemplate({ children }: { children: ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
