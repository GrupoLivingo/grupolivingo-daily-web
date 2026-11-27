import type { Metadata } from "next";
import { Outfit, Figtree } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PromoBar } from "@/components/PromoBar";
import { FloatingActions } from "@/components/FloatingActions";
import "./globals.css";

const display = Outfit({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: "daily · Coworking en Madrid", template: "%s · daily" },
  description:
    "Coworkings en Chamberí, Malasaña, Castellana y Lavapiés. Puestos flexibles, fijos y oficinas privadas sin permanencia.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <PromoBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
