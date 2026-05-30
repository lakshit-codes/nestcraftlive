import React from "react";
import type { Metadata } from "next";
import StoreProvider from "./StoreProvider";
import AppLayout from "./AppLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nestcraft Living • Artful Furniture Design",
  description: "Nestcraft Living designs organic, architectural-grade furnishings forged with heirloom timber, Italian travertine, and French bouclé.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <StoreProvider>
          <AppLayout>{children}</AppLayout>
        </StoreProvider>
      </body>
    </html>
  );
}
