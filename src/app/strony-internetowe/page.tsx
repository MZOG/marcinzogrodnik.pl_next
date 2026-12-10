import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";

import { Chat } from "@/components/chat";
import { Breadcrumbs } from "@/components/page-sections";
import { AREA_SERVED } from "@/lib/contact";
import { getAllPosts } from "@/lib/blog";

const SITE_URL = "https://marcinzogrodnik.pl";
const PAGE_URL = `${SITE_URL}/strony-internetowe`;

const title = "Tworzenie stron internetowych dla firm";
const description =
  "Szybkie, nowoczesne strony internetowe dla firm i specjalistów. Indywidualny projekt, Next.js lub WordPress, przygotowanie pod SEO i bezpośredni kontakt z programistą.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/strony-internetowe" },
  openGraph: {
    title: `${title} | Marcin Zogrodnik`,
    description,
    url: "/strony-internetowe",
    type: "website",
    locale: "pl_PL",
    siteName: "Marcin Zogrodnik",
  },
};

const included = [
  "Indywidualny projekt dopasowany do Twojej marki i klientów",
  "Pełna responsywność - telefon, tablet i komputer",
  "Szybkie ładowanie i dobre wyniki Core Web Vitals",
  "Podstawowe SEO: struktura nagłówków, meta tagi, mapa strony, dane strukturalne",
  "Formularz kontaktowy lub inne sposoby zbierania zapytań",
  "Podłączenie domeny, certyfikat SSL i wdrożenie",
  "Podpięcie Google Search Console i analityki",
  "Wsparcie po starcie strony",
];

const types = [
  {
    title: "Strona firmowa",
    description:
      "Klasyczna strona z podstronami usług, informacjami o firmie, realizacjami i kontaktem. Dobry wybór, gdy chcesz pozyskiwać klientów z Google na kilka różnych usług.",
  },
  {
    title: "Landing page",
    description:
      "Jedna strona skupiona na jednej ofercie i jednym działaniu - telefonie, zapisie albo zapytaniu. Sprawdza się przy kampaniach reklamowych i nowych usługach.",
  },
  {
    title: "Strona dla specjalisty",
    description:
      "Strona dla psychologa, trenera, doradcy czy kancelarii. Buduje zaufanie, przedstawia ofertę i ułatwia umówienie pierwszej wizyty.",
  },
  {
    title: "Strona z funkcjami",
    description:
      "Rezerwacje, kalkulatory, panel klienta, integracje z CRM. Gdy strona ma nie tylko informować, ale też wykonywać konkretną pracę.",
  },
];

const steps = [
  {
    title: "Rozmowa i zakres",
    description:
      "Opowiadasz o firmie, klientach i celu strony. Ustalamy podstrony, funkcje i termin.",
  },
  {
    title: "Projekt",
    description:
      "Przygotowuję projekt graficzny. Wprowadzamy poprawki, zanim zacznę kodować.",
  },
  {
    title: "Wdrożenie",
    description:
      "Koduję stronę, dbam o szybkość i SEO, uzupełniamy treści i testujemy na różnych urządzeniach.",
  },
  {
    title: "Start i wsparcie",
    description:
      "Strona trafia pod Twoją domenę i do Google. Po starcie pomagam w zmianach i rozwoju.",
  },
];

const faq = [
  {
    question: "Ile kosztuje stworzenie strony internetowej?",
    answer:
      "Cena zależy od liczby podstron, indywidualnego projektu i dodatkowych funkcji. Prosty landing page kosztuje mniej niż rozbudowana strona firmowa z integracjami. Opisz swój projekt w czacie, a przygotuję wstępną wycenę.",
  },
  {
    question: "Ile trwa wykonanie strony?",
    answer:
      "Prosta strona z gotowymi treściami może powstać szybko. Strona z indywidualnym projektem i większą liczbą podstron wymaga więcej czasu, bo dochodzi etap projektowania. Najczęściej na termin najbardziej wpływa przygotowanie treści i zdjęć. Konkretny termin podaję po ustaleniu zakresu.",
  },
  {
    question: "WordPress czy Next.js - na czym zrobisz moją stronę?",
    answer:
      "Pracuję w obu technologiach. WordPress sprawdza się, gdy chcesz samodzielnie i często edytować treści. Next.js daje najwyższą szybkość, bezpieczeństwo i elastyczność. Dobieram technologię do Twoich potrzeb, a nie odwrotnie.",
  },
  {
    question: "Czy strona będzie przygotowana pod Google?",
    answer:
      "Tak. Każda strona ma poprawną strukturę nagłówków, meta tagi, mapę strony, dane strukturalne i jest zoptymalizowana pod szybkość. To fundament, na którym możesz budować widoczność w Google.",
  },
  {
    question: "Czy będę mógł sam edytować treści?",
    answer:
      "Tak, jeśli tego potrzebujesz. Mogę podpiąć prosty panel do edycji tekstów, zdjęć i wpisów na blogu.",
  },
  {
    question: "Czy robisz strony tylko dla firm z Katowic?",
    answer:
      "Nie. Mieszkam w Katowicach i najczęściej pracuję z firmami ze Śląska (Katowice, Gliwice, Zabrze, Tychy, Sosnowiec, Chorzów i okolice), ale dla firm z innych miast w Polsce robię strony zdalnie, na tych samych zasadach.",
  },
  {
    question: "Czy pomagasz po uruchomieniu strony?",
    answer:
      "Tak. Po starcie strony pomagam w poprawkach, aktualizacjach i dalszym rozwoju. Masz bezpośredni kontakt ze mną, bez pośredników.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Tworzenie stron internetowych",
      serviceType: "Tworzenie stron internetowych",
      description,
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: AREA_SERVED,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Strony internetowe", item: PAGE_URL },
      ],
    },
  ],
};

export default function WebsitesPage() {
  const posts = getAllPosts().slice(0, 4);

  return (
    <main className="min-h-dvh">
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-24 lg:px-12">
        <Breadcrumbs current="Strony internetowe" />
        <p className="mb-4 text-sm font-medium text-primary">
          Strony internetowe
        </p>

        <h1 className="max-w-4xl text-[2.5rem] leading-[1.08] font-medium tracking-[-0.045em] sm:text-6xl">
          Tworzenie stron internetowych, które pracują na Twoją firmę.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          Projektuję i koduję szybkie strony internetowe dla firm, specjalistów
          i usługodawców. Bez szablonowego wyglądu, bez pośredników - pracujesz
          bezpośrednio z programistą z ponad 9-letnim doświadczeniem.
        </p>

        <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
          Działam z Katowic i pracuję z firmami z całego Śląska - z Gliwic,
          Zabrza, Tych, Sosnowca czy Chorzowa. Dla firm z innych miast w Polsce
          robię strony zdalnie, na tych samych zasadach.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#chat"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
          >
            Wyceń swoją stronę
          </a>
          <Link
            href="/opinie"
            className="inline-flex h-11 items-center gap-2 rounded-md border px-6 text-sm font-medium transition-colors hover:bg-card"
          >
            Zobacz opinie klientów
          </Link>
        </div>
      </section>

      {/* CO DOSTAJESZ */}
      <section className="border-t">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-12 lg:px-12">
          <div>
            <p className="mb-4 text-sm font-medium text-primary">
              Co dostajesz
            </p>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
              Strona gotowa do pozyskiwania klientów.
            </h2>
            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Ładna strona to za mało. Dobra strona firmowa szybko się ładuje,
              jasno komunikuje ofertę i prowadzi odwiedzającego do kontaktu.
              Więcej o tym piszę w artykule{" "}
              <Link
                href="/blog/co-powinna-zawierac-dobra-strona-internetowa"
                className="text-foreground underline underline-offset-4"
              >
                co powinna zawierać dobra strona internetowa
              </Link>
              .
            </p>
          </div>

          <ul className="grid gap-3">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border bg-card p-4 text-[15px] leading-6"
              >
                <Check className="mt-0.5 size-4 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RODZAJE */}
      <section className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium text-primary">
              Rodzaje stron
            </p>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
              Jaką stronę potrzebujesz?
            </h2>
          </div>

          <div className="mt-10 grid sm:mt-16 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2">
            {types.map((type) => (
              <div key={type.title} className="bg-background p-6 sm:p-7">
                <h3 className="text-lg font-medium tracking-tight">
                  {type.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIE */}
      <section className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-medium text-primary">
              Technologie
            </p>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
              Next.js lub WordPress - dobrane do celu.
            </h2>
            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Strony w Next.js są bardzo szybkie, bezpieczne i świetnie radzą
              sobie w Google. WordPress daje wygodny panel i ogromny wybór
              wtyczek. Na co dzień pracuję z React, Next.js, TypeScript
              i Tailwind CSS, a WordPress znam od lat. Nie wiesz, co wybrać?
              Przeczytaj porównanie{" "}
              <Link
                href="/blog/wordpress-czy-next-js"
                className="text-foreground underline underline-offset-4"
              >
                WordPress czy Next.js
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* PROCES */}
      <section className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium text-primary">
              Jak pracuję
            </p>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
              Od rozmowy do gotowej strony.
            </h2>
            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Szczegóły terminów opisuję w artykule{" "}
              <Link
                href="/blog/ile-trwa-stworzenie-strony-internetowej"
                className="text-foreground underline underline-offset-4"
              >
                ile trwa stworzenie strony internetowej
              </Link>
              .
            </p>
          </div>

          <ol className="mt-10 grid sm:mt-16 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border bg-card p-5">
                <span className="text-sm font-medium text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-xl font-medium tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t" id="faq">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
          <p className="mb-4 text-sm font-medium text-primary">FAQ</p>
          <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
            Najczęstsze pytania
          </h2>

          <div className="mt-12 divide-y border-y">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {item.question}
                  <span className="text-muted-foreground transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="border-t">
          <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
            <p className="mb-4 text-sm font-medium text-primary">
              Poradniki
            </p>
            <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
              Zanim zamówisz stronę
            </h2>

            <div className="mt-10 grid sm:mt-12 gap-4 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-xl border bg-card p-6 transition-colors hover:bg-muted/60"
                >
                  <h3 className="text-lg font-medium tracking-tight">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                    Czytaj
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CHAT */}
      <section className="border-t">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
          <h2 className="mb-8 text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
            Opowiedz o swojej stronie.
          </h2>
          <Chat
            introMessages={[
              "Jaką stronę internetową potrzebujesz dla swojej firmy?",
            ]}
            suggestions={[
              "Strona firmowa",
              "Landing page pod jedną usługę",
              "Nowa wersja obecnej strony",
              "Nie wiem jeszcze, chcę się poradzić",
            ]}
          />
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
