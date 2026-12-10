import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bot, Boxes, Cable, Code2, Globe, Layers3 } from "lucide-react";

export const services = [
  {
    number: "01",
    title: "Strony internetowe & landing page",
    description:
      "Nowoczesne strony firmowe, strony usługowe i landing page nastawione na dobry design, szybkość i pozyskiwanie klientów.",
    icon: Globe,
    href: "/strony-internetowe",
  },
  {
    number: "02",
    title: "Aplikacje webowe",
    description:
      "Dedykowane aplikacje dopasowane do konkretnego procesu, biznesu lub pomysłu.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Narzędzia dla firm",
    description:
      "Panele administracyjne, systemy wewnętrzne i dedykowane narzędzia usprawniające codzienną pracę.",
    icon: Boxes,
  },
  {
    number: "04",
    title: "Automatyzacje",
    description:
      "Automatyzacja powtarzalnych zadań, integracje między systemami i procesy działające bez ręcznej pracy.",
    icon: Bot,
  },
  {
    number: "05",
    title: "MVP",
    description:
      "Pierwsza wersja produktu pozwalająca szybko zweryfikować pomysł bez budowania wszystkiego od razu.",
    icon: Layers3,
  },
  {
    number: "06",
    title: "Integracje",
    description:
      "Łączenie istniejących systemów, API i usług w jeden spójny proces.",
    icon: Cable,
  },
];

export const servicesIntro =
  "Od prostych stron internetowych po dedykowane narzędzia, automatyzacje i całe produkty cyfrowe. Opowiedz mi, czego potrzebujesz, a dobierzemy rozwiązanie do Twojego pomysłu.";

export function ServicesGrid({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <div className="grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => {
        const Icon = service.icon;

        return (
          <div
            key={service.number}
            className="group bg-background p-6 transition-colors hover:bg-card sm:p-7"
          >
            <div className="flex items-start justify-between">
              <Icon className="size-5 text-muted-foreground" />

              <span className="text-xs text-muted-foreground">
                {service.number}
              </span>
            </div>

            <Heading className="mt-8 text-lg font-medium tracking-tight sm:mt-12">
              {service.title}
            </Heading>

            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
              {service.description}
            </p>

            {"href" in service && service.href && (
              <Link
                href={service.href}
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
              >
                Tworzenie stron internetowych
                <ArrowUpRight className="size-4" />
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function Services() {
  return (
    <section className="border-t" id="services">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-primary">
            Co mogę zbudować
          </p>

          <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
            Strony internetowe, aplikacje i automatyzacje.
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {servicesIntro}
          </p>
        </div>

        <div className="mt-10 sm:mt-16">
          <ServicesGrid />
        </div>

        <Link
          href="/uslugi"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Wszystkie usługi
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
