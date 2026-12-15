import type { Viewport } from "next";
import type { ReactNode } from "react";
import "./stile.css";

export const metadata = { title: "Seguito" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#ffffff" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <body className="flex h-dvh flex-col bg-fondo pt-[env(safe-area-inset-top)] text-inchiostro antialiased">{children}</body>
    </html>
  );
}
