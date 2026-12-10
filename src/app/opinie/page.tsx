import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { TestimonialsGrid } from "@/components/testimonials";
import {
  ChatSection,
  JsonLd,
  PageHeader,
  SITE_URL,
  Section,
  breadcrumbJsonLd,
} from "@/components/page-sections";

const PAGE_URL = `${SITE_URL}/opinie`;

const title = "Opinie klientów o współpracy przy stronach i aplikacjach";
const description =
  "Opinie firm i osób, dla których tworzyłem strony internetowe, sklepy i aplikacje. Programista z Katowic, pracuję z firmami ze Śląska i całej Polski.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/opinie" },
  openGraph: {
    title: `${title} | Marcin Zogrodnik`,
    description,
    url: "/opinie",
    type: "website",
    locale: "pl_PL",
    siteName: "Marcin Zogrodnik",
  },
};

export default function TestimonialsPage() {
  return (
    <main className="min-h-dvh">
      <PageHeader
        breadcrumb="Opinie"
        eyebrow="Opinie"
        title="Nie musisz wierzyć mi na słowo."
        lead={
          <p>
            Kilka słów od osób i firm, z którymi miałem okazję współpracować.
          </p>
        }
      />

      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <h2 className="sr-only">Opinie klientów</h2>
        <TestimonialsGrid />
      </section>

      <Section
        muted
        eyebrow="Katowice, Śląsk i cała Polska"
        title="Strony i aplikacje dla firm ze Śląska i całej Polski."
        lead={
          <>
            <p>
              Pracuję z Katowic. Tworzę strony internetowe, sklepy i aplikacje
              dla firm ze Śląska, a zdalnie dla klientów z całej Polski. Przy
              każdym projekcie masz bezpośredni kontakt ze mną, od pierwszej
              rozmowy po wsparcie po starcie.
            </p>
          </>
        }
      >
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link
            href="/uslugi"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            Zobacz usługi
            <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/proces"
            className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            Jak wygląda współpraca
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </Section>

      <ChatSection
        title="Porozmawiajmy o Twoim projekcie."
        intro="Co chcesz zbudować?"
      />

      <JsonLd data={breadcrumbJsonLd("Opinie", PAGE_URL)} />
    </main>
  );
}
