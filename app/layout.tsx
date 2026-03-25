import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Sidelinjen Bar & Lounge — Grünerløkka, Oslo" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="no"><body>{children}</body></html>;
}
