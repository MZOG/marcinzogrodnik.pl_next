import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";

import { ServicesGrid, services, servicesIntro } from "@/components/services";
import {
  ChatSection,
  CityList,
  Faq,
  JsonLd,
  PageHeader,
  SITE_URL,
  Section,
  breadcrumbJsonLd,
  faqJsonLd,
  type FaqItem,
} from "@/components/page-sections";
import { AREA_SERVED, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/contact";

const PAGE_URL = `${SITE_URL}/uslugi`;

const title = "Usługi: strony internetowe, aplikacje i automatyzacje - Katowice i Śląsk";
const description =
  "Strony internetowe, landing page, aplikacje webowe, narzędzia dla firm, automatyzacje i MVP. Programista z Katowic, pracuję z firmami z całego Śląska i zdalnie w całej Polsce.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/uslugi" },
  openGraph: {
    title: `${title} | Marcin Zogrodnik`,
    description,
    url: "/uslugi",
    type: "website",
    locale: "pl_PL",
    siteName: "Marcin Zogrodnik",
  },
};

const reasons = [
  "Rozmawiasz bezpośrednio z osobą, która projektuje i koduje Twój projekt, bez pośredników i przekazywania informacji dalej.",
  "Ponad 9 lat doświadczenia w tworzeniu stron i aplikacji webowych.",
  "Jedna osoba odpowiada za całość: projekt, kod, wdrożenie i wsparcie po starcie.",
  "Technologię dobieram do potrzeb firmy: Next.js, React, TypeScript albo WordPress.",
  "Kontakt po polsku, w tej samej strefie czasowej, przez czat, e-mail lub telefon.",
];

const faq: FaqItem[] = [
  {
    question: "Czy pracujesz tylko z firmami z Katowic?",
    answer:
      "Nie. Mieszkam w Katowicach i najczęściej pracuję z firmami ze Śląska, m.in. z Katowic, Gliwic, Zabrza, Tychów, Sosnowca i Chorzowa. Dla firm z innych miast w Polsce realizuję projekty zdalnie, na tych samych zasadach.",
  },
  {
    question: "Jakie usługi programistyczne oferujesz firmom ze Śląska?",
    answer:
      "Tworzę strony internetowe i landing page, aplikacje webowe na zamówienie, panele administracyjne i narzędzia wewnętrzne, automatyzacje i integracje między systemami oraz MVP nowych produktów.",
  },
  {
    question: "Ile kosztuje strona lub aplikacja?",
    answer:
      "Cena zależy od zakresu projektu i jest ustalana indywidualnie. Opisz swój pomysł w czacie, a po krótkiej rozmowie przygotuję wstępną wycenę.",
  },
  {
    question: "Jak mogę się skontaktować?",
    answer: `Najszybciej przez czat na stronie. Możesz też napisać na ${CONTACT_EMAIL} albo zadzwonić pod numer ${CONTACT_PHONE}.`,
  },
];

const jsonLd = {
  "@graph": [
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#services`,
      name: "Usługi",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: { "@id": `${SITE_URL}/#person` },
          areaServed: AREA_SERVED,
          ...("href" in service && service.href
            ? { url: `${SITE_URL}${service.href}` }
            : {}),
        },
      })),
    },
    faqJsonLd(PAGE_URL, faq),
    breadcrumbJsonLd("Usługi", PAGE_URL),
  ],
};

export default function ServicesPage() {
  return (
    <main className="min-h-dvh">
      <PageHeader
        breadcrumb="Usługi"
        eyebrow="Co mogę zbudować"
        title="Strony internetowe, aplikacje i automatyzacje."
        lead={
          <>
            <p>{servicesIntro}</p>
            <p className="mt-4">
              Działam z Katowic i pracuję z firmami z całego Śląska, a zdalnie
              z klientami z całej Polski.
            </p>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <h2 className="sr-only">Lista usług</h2>
        <ServicesGrid />
      </section>

      <Section
        muted
        eyebrow="Katowice i Śląsk"
        title="Programista dla firm z Katowic i całego Śląska."
        lead={
          <>
            <p>
              Mieszkam i pracuję w Katowicach. Tworzę strony internetowe,
              aplikacje i automatyzacje dla firm z Katowic, Gliwic, Zabrza,
              Tychów, Sosnowca, Chorzowa i innych miast Śląska, zarówno dla
              małych firm usługowych, jak i dla większych projektów.
            </p>
            <p>
              Dla firm z innych miast w Polsce pracuję zdalnie, na tych samych
              zasadach i z takim samym zaangażowaniem.
            </p>
          </>
        }
      >
        <CityList />
      </Section>

      <Section
        eyebrow="Dlaczego bezpośrednio"
        title="Jedna osoba od pomysłu do wdrożenia."
      >
        <ul className="grid gap-3 md:grid-cols-2">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-3 rounded-lg border bg-card p-4 text-[15px] leading-6"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              {reason}
            </li>
          ))}
        </ul>

        <Link
          href="/strony-internetowe"
          className="mt-8 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
        >
          Szczegóły: tworzenie stron internetowych
          <ArrowUpRight className="size-4" />
        </Link>
      </Section>

      <Section muted eyebrow="FAQ" title="Najczęstsze pytania.">
        <Faq items={faq} />
      </Section>

      <ChatSection
        title="Opowiedz, czego potrzebujesz."
        intro="Którą z usług chcesz omówić?"
      />

      <JsonLd data={jsonLd} />
    </main>
  );
}
