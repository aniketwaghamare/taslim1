import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glassa Decor | Architecture, Interiors & uPVC Windows in Pune",
  description:
    "Glassa Decor provides architecture, turnkey interiors, uPVC windows, glass glazing and commercial fit-outs in Pune.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
