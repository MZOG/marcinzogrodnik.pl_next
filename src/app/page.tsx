import { Chat } from "@/components/chat";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { FinalCta } from "@/components/final-cta";
import { AREA_SERVED, BASE_CITY, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/contact";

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
      jobTitle: "Front-End Developer",
      knowsAbout: [
        "Tworzenie stron internetowych",
        "Next.js",
        "React",
        "WordPress",
        "Aplikacje webowe",
        "SEO techniczne",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "Marcin Zogrodnik - tworzenie stron internetowych i aplikacji",
      url: siteUrl,
      founder: { "@id": `${siteUrl}/#person` },
      areaServed: AREA_SERVED,
      address: {
        "@type": "PostalAddress",
        addressLocality: BASE_CITY,
        addressRegion: "śląskie",
        addressCountry: "PL",
      },
      email: CONTACT_EMAIL,
      telephone: `+48 ${CONTACT_PHONE}`,
      inLanguage: "pl-PL",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Usługi",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Tworzenie stron internetowych",
              url: `${siteUrl}/strony-internetowe`,
            },
          },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing page" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aplikacje webowe na zamówienie" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automatyzacje i integracje" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "MVP dla startupów" } },
        ],
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-dvh">
      <div className="mx-auto grid min-h-dvh max-w-7xl grid-cols-[minmax(0,1fr)] gap-x-12 px-6 pt-18 pb-6 sm:px-8 lg:grid-cols-2 lg:px-12 lg:pt-0 lg:pb-0">
        <Hero />
        <Chat className="flex min-h-0 items-center lg:py-12" />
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
