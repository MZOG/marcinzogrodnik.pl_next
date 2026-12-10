import { getAllPosts, getLastModified } from "@/lib/blog";
import { BASE_CITY, CONTACT_EMAIL, CONTACT_PHONE, SERVED_CITIES } from "@/lib/contact";

// Generowany przy buildzie. Lista wpisów bierze tylko opublikowane posty
// (published: true), więc aktualizuje się przy każdym deployu po nowym wpisie.
export const dynamic = "force-static";

const SITE_URL = "https://marcinzogrodnik.pl";

export function GET() {
  const posts = getAllPosts();

  const blogList = posts
    .map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description} (${getLastModified(post)})`,
    )
    .join("\n");

  const body = `# Marcin Zogrodnik

> Marcin Zogrodnik to niezależny front-end developer z Katowic z ponad 9-letnim doświadczeniem. Projektuje i koduje strony internetowe dla firm i specjalistów, landing page, aplikacje webowe, narzędzia dla firm, automatyzacje i MVP. Pracuje w Next.js, React, TypeScript, Tailwind CSS i WordPress. Klient współpracuje bezpośrednio z programistą, bez pośredników.

## Lokalizacja i obszar działania

- Siedziba: ${BASE_CITY} (województwo śląskie).
- Główny obszar: Śląsk, m.in. ${SERVED_CITIES.join(", ")}.
- Cała Polska: dla firm z innych miast strony realizowane zdalnie.
- Język: polski.

## Usługi

Pełna lista: ${SITE_URL}/uslugi

- [Tworzenie stron internetowych](${SITE_URL}/strony-internetowe): strony firmowe, landing page i strony dla specjalistów (np. gabinetów). Indywidualny projekt, Next.js lub WordPress, responsywność, szybkie ładowanie, podstawowe SEO, wdrożenie i wsparcie po starcie.
- [Aplikacje webowe na zamówienie](${SITE_URL}/uslugi): dedykowane aplikacje, panele dla klientów i systemy wewnętrzne.
- [Automatyzacje i integracje](${SITE_URL}/uslugi): łączenie systemów, API i automatyzacja powtarzalnych zadań.
- [MVP dla startupów](${SITE_URL}/uslugi): pierwsza wersja produktu do sprawdzenia pomysłu.

## Jak wygląda współpraca

Szczegóły: ${SITE_URL}/proces

1. Rozmowa o pomyśle (przez czat na stronie, e-mail lub telefon).
2. Ustalenie zakresu i wstępna wycena.
3. Projekt, realizacja i wdrożenie.
4. Wsparcie i rozwój po starcie.

Cena zależy od zakresu projektu i jest ustalana indywidualnie.

## Kontakt

- E-mail: ${CONTACT_EMAIL}
- Telefon: ${CONTACT_PHONE}
- Czat na stronie: ${SITE_URL}/#chat (odpowiada asystent AI, Marcin odpisuje osobiście)
- [Opinie klientów](${SITE_URL}/opinie)

## Blog (poradniki dla firm zamawiających stronę)

${blogList}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
