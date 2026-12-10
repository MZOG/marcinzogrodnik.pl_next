import Link from "next/link";
import type { Metadata } from "next";

import { ProcessSteps } from "@/components/process";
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
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/contact";

const PAGE_URL = `${SITE_URL}/proces`;

const title = "Jak wygląda współpraca: od pomysłu do gotowej strony lub aplikacji";
const description =
  "Jak wygląda tworzenie strony internetowej lub aplikacji krok po kroku: rozmowa, zakres i wycena, realizacja, wdrożenie i wsparcie. Programista z Katowic, współpraca z firmami ze Śląska i całej Polski.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/proces" },
  openGraph: {
    title: `${title} | Marcin Zogrodnik`,
    description,
    url: "/proces",
    type: "website",
    locale: "pl_PL",
    siteName: "Marcin Zogrodnik",
  },
};

const details = [
  {
    title: "Rozmowa o pomyśle",
    description:
      "Opowiadasz, czym zajmuje się Twoja firma, kim są Twoi klienci i co chcesz osiągnąć. Wystarczy czat na stronie, e-mail albo telefon. Nie potrzebujesz specyfikacji ani wiedzy technicznej.",
  },
  {
    title: "Zakres i wstępna wycena",
    description:
      "Porządkujemy pomysł: co jest potrzebne na start, a co może poczekać na kolejną wersję. Na tej podstawie przygotowuję wstępną wycenę i termin.",
  },
  {
    title: "Projekt i realizacja",
    description:
      "Projektuję i koduję rozwiązanie. Na bieżąco widzisz postępy i możesz zgłaszać uwagi, zanim wszystko zostanie zamknięte.",
  },
  {
    title: "Wdrożenie",
    description:
      "Uruchamiam stronę lub aplikację pod Twoją domeną, sprawdzam działanie na różnych urządzeniach i podpinam podstawowe narzędzia, np. Google Search Console.",
  },
  {
    title: "Wsparcie i rozwój",
    description:
      "Po starcie pomagam w poprawkach, aktualizacjach i dalszym rozwoju. Masz kontakt bezpośrednio ze mną.",
  },
];

const faq: FaqItem[] = [
  {
    question: "Czy muszę mieć gotową specyfikację projektu?",
    answer:
      "Nie. Wystarczy, że opiszesz swój pomysł i cel. Zakres ustalamy razem podczas rozmowy.",
  },
  {
    question: "Jak wygląda kontakt w trakcie projektu?",
    answer: `Rozmawiamy przez e-mail (${CONTACT_EMAIL}), telefon (${CONTACT_PHONE}) albo czat. Zawsze kontaktujesz się bezpośrednio ze mną, bez pośredników.`,
  },
  {
    question: "Czy współpracujesz z firmami spoza Katowic?",
    answer:
      "Tak. Mieszkam w Katowicach i najczęściej pracuję z firmami ze Śląska, ale cały proces można przeprowadzić zdalnie, więc współpracuję też z firmami z innych miast w Polsce.",
  },
  {
    question: "Od czego zależy czas realizacji?",
    answer:
      "Od zakresu projektu i od tego, jak szybko powstają treści i materiały. Konkretny termin podaję po ustaleniu zakresu.",
  },
];

const jsonLd = {
  "@graph": [
    {
      "@type": "HowTo",
      "@id": `${PAGE_URL}#howto`,
      name: "Jak wygląda współpraca przy tworzeniu strony lub aplikacji",
      description,
      step: details.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.description,
      })),
    },
    faqJsonLd(PAGE_URL, faq),
    breadcrumbJsonLd("Proces", PAGE_URL),
  ],
};

export default function ProcessPage() {
  return (
    <main className="min-h-dvh">
      <PageHeader
        breadcrumb="Proces"
        eyebrow="Jak to działa"
        title="Od pomysłu do realizacji."
        lead={
          <>
            <p>
              Bez skomplikowanych procesów i niepotrzebnej dokumentacji.
              <span className="block">
                Zaczynamy od tego, co naprawdę chcesz osiągnąć.
              </span>
            </p>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <h2 className="sr-only">Trzy kroki współpracy</h2>
        <ProcessSteps />
      </section>

      <Section
        muted
        eyebrow="Krok po kroku"
        title="Jak wygląda współpraca w szczegółach."
      >
        <ol className="grid max-w-3xl gap-8">
          {details.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
              <span className="text-sm font-medium text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-medium tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        eyebrow="Katowice i Śląsk"
        title="Współpraca z firmami z Katowic i Śląska."
        lead={
          <>
            <p>
              Mieszkam w Katowicach, więc najczęściej pracuję z firmami z
              okolicy: z Katowic, Gliwic, Zabrza, Tychów, Sosnowca, Chorzowa i
              innych miast regionu. Cały proces da się jednak przeprowadzić
              zdalnie, dlatego współpracuję też z firmami z całej Polski.
            </p>
            <p>
              Przed pierwszą rozmową warto zebrać kilka informacji o firmie i
              klientach. Pomoże w tym poradnik{" "}
              <Link
                href="/blog/jak-przygotowac-tresci-na-strone-internetowa"
                className="text-foreground underline underline-offset-4"
              >
                jak przygotować treści na stronę internetową
              </Link>
              .
            </p>
          </>
        }
      >
        <CityList />
      </Section>

      <Section muted eyebrow="FAQ" title="Najczęstsze pytania.">
        <Faq items={faq} />
      </Section>

      <ChatSection
        title="Zacznijmy od rozmowy."
        intro="Opowiedz krótko o swoim pomyśle. Od tego zaczyna się każdy projekt."
      />

      <JsonLd data={jsonLd} />
    </main>
  );
}
