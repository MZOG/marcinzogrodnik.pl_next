import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#11151c",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://marcinzogrodnik.pl"),
  title: {
    default: "Tworzenie stron i aplikacji na zamówienie | Marcin Zogrodnik",
    template: "%s | Marcin Zogrodnik",
  },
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

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    url: "https://marcinzogrodnik.pl",
    title: "Tworzenie stron i aplikacji na zamówienie | Marcin Zogrodnik",
    description:
      "Tworzę strony internetowe, aplikacje webowe i narzędzia na zamówienie. Opowiedz mi o swoim pomyśle, a wspólnie określimy najlepsze rozwiązanie.",
    type: "website",
    locale: "pl_PL",
    siteName: "Marcin Zogrodnik",
  },

  twitter: {
    card: "summary_large_image",
    title: "Tworzenie stron i aplikacji na zamówienie | Marcin Zogrodnik",
    description:
      "Tworzę strony internetowe, aplikacje webowe i narzędzia na zamówienie.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={cn("dark h-full antialiased", manrope.variable)}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
