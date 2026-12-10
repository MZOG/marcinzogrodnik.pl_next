import Link from "next/link";

import { Chat } from "@/components/chat";
import { SERVED_CITIES } from "@/lib/contact";
import { cn } from "@/lib/utils";

export const SITE_URL = "https://marcinzogrodnik.pl";

const H2 =
  "text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]";
const LEAD = "text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8";

type Crumb = { label: string; href: string };

export function Breadcrumbs({
  current,
  parents = [],
}: {
  current: string;
  parents?: Crumb[];
}) {
  const trail: Crumb[] = [{ label: "Strona główna", href: "/" }, ...parents];

  return (
    <nav aria-label="Okruszki" className="mb-6 text-sm text-muted-foreground">
      <ol className="flex min-w-0 items-center gap-2">
        {trail.map((crumb) => (
          <li key={crumb.href} className="flex shrink-0 items-center gap-2">
            <Link href={crumb.href} className="hover:text-foreground">
              {crumb.label}
            </Link>
            <span aria-hidden className="text-border">
              /
            </span>
          </li>
        ))}
        <li className="min-w-0">
          <span
            aria-current="page"
            title={current}
            className="block truncate text-foreground"
          >
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: React.ReactNode;
  breadcrumb: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16 lg:px-12">
      <Breadcrumbs current={breadcrumb} />
      <p className="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
      <h1 className="max-w-4xl text-[2.5rem] leading-[1.08] font-medium tracking-[-0.045em] sm:text-6xl">
        {title}
      </h1>
      <div className={cn("mt-6 max-w-2xl", LEAD)}>{lead}</div>
      {children}
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  lead,
  children,
  className,
  muted = false,
}: {
  eyebrow?: string;
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  muted?: boolean;
}) {
  return (
    <section className={cn("border-t", muted && "bg-card")}>
      <div
        className={cn(
          "mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12",
          className,
        )}
      >
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
          )}
          <h2 className={H2}>{title}</h2>
          {lead && <div className={cn("mt-6 space-y-4", LEAD)}>{lead}</div>}
        </div>
        {children && <div className="mt-10 sm:mt-14">{children}</div>}
      </div>
    </section>
  );
}

export function CityList() {
  return (
    <ul className="flex flex-wrap gap-2">
      {SERVED_CITIES.map((city) => (
        <li
          key={city}
          className="rounded-md border bg-card px-3 py-1.5 text-sm text-foreground"
        >
          {city}
        </li>
      ))}
      <li className="rounded-md border border-dashed px-3 py-1.5 text-sm text-muted-foreground">
        oraz zdalnie cała Polska
      </li>
    </ul>
  );
}

export type FaqItem = { question: string; answer: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="max-w-3xl divide-y border-y">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
            {item.question}
            <span
              aria-hidden
              className="text-muted-foreground transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 leading-7 text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(url: string, items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(name: string, url: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

export function ChatSection({
  title,
  intro,
  suggestions,
}: {
  title: string;
  intro: string;
  suggestions?: string[];
}) {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
        <h2 className={cn("mb-8", H2)}>{title}</h2>
        <Chat introMessages={[intro]} suggestions={suggestions} />
      </div>
    </section>
  );
}
