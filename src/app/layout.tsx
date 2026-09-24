import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Tworzenie stron, aplikacji i narzędzi na zamówienie | Marcin Zogrodnik",
  description:
    "Masz pomysł na stronę, aplikację, narzędzie lub automatyzację? Opowiedz mi o nim. Pomogę przełożyć pomysł na konkretne rozwiązanie i przygotuję wstępną ofertę.",

  keywords: [
    "tworzenie stron internetowych",
    "tworzenie aplikacji",
    "aplikacje na zamówienie",
    "oprogramowanie na zamówienie",
    "dedykowane aplikacje",
    "strony internetowe na zamówienie",
    "tworzenie MVP",
    "automatyzacje",
    "narzędzia dla firm",
    "Marcin Zogrodnik",
  ],

  authors: [
    {
      name: "Marcin Zogrodnik",
    },
  ],

  creator: "Marcin Zogrodnik",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Masz pomysł? Zbudujmy go.",
    description:
      "Opowiedz mi o swoim pomyśle. Pomogę przełożyć go na konkretne rozwiązanie i przygotuję wstępną ofertę.",
    type: "website",
    locale: "pl_PL",
    siteName: "Marcin Zogrodnik",
  },

  twitter: {
    card: "summary_large_image",
    title: "Masz pomysł? Zbudujmy go.",
    description:
      "Opowiedz mi o swoim pomyśle. Pomogę przełożyć go na konkretne rozwiązanie i przygotuję wstępną ofertę.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={cn("h-full", "antialiased", geistSans.className)}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
