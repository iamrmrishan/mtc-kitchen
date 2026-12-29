import type { Metadata, Viewport } from "next";
import { Archivo, Bungee } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/top-bar";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";

// Sign lettering, drawn from street signage.
const bungee = Bungee({ weight: "400", subsets: ["latin"], variable: "--font-bungee" });
// Text and labels; the width axis gives the condensed plate labels.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Skyrim Travels — flights, visas and holidays from Sri Lanka",
  description:
    "Skyrim Travels (Pvt) Ltd is a travel agency in Madapatha, Sri Lanka. Request a flight quote, get visa assistance, and book holidays, hotels and travel insurance.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bungee.variable} ${archivo.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-mist px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <TopBar />
        <main id="main">{children}</main>
        <Footer />
        <Toaster position="top-center" offset={{ top: 80 }} mobileOffset={{ top: 72 }} />
      </body>
    </html>
  );
}
