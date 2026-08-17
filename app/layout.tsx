import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { PlusIcon } from "lucide-react";
import "./globals.css";
import { Button } from "@/components/ui/button";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BGC Flea — Secondhand marketplace for expats in BGC",
  description:
    "Buy and sell secondhand furniture, tech, cars and more with fellow expats in BGC, Makati and Pasig.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900">
        <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/90 backdrop-blur">
          <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight text-emerald-700">
              BGC Flea
            </Link>
            <Button asChild size="sm">
              <Link href="/sell">
                <PlusIcon />
                Sell
              </Link>
            </Button>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
