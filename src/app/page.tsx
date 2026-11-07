import { Chat } from "@/components/chat";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { FinalCta } from "@/components/final-cta";

const siteUrl = "https://marcinzogrodnik.pl";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Marcin Zogrodnik",
      inLanguage: "pl-PL",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Marcin Zogrodnik",
      url: siteUrl,
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-dvh">
      <div className="mx-auto grid min-h-dvh max-w-7xl pt-18 lg:grid-cols-2 lg:pt-0">
        <Hero />
        <Chat className="flex min-h-0 items-center px-4 pb-4 sm:px-6 lg:px-8 lg:py-12" />
      </div>
      <Services />
      <Process />
      <Testimonials />
      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
