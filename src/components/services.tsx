import Link from "next/link";
import { ArrowUpRight, Bot, Boxes, Code2, Globe, Layers3 } from "lucide-react";

const services = [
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
    icon: ArrowUpRight,
  },
];

export function Services() {
  return (
    <section className="border-t" id="services">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 xl:px-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-muted-foreground">
            Co mogę zbudować
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Strony internetowe, aplikacje i automatyzacje.
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Od prostych stron internetowych po dedykowane narzędzia,
            automatyzacje i całe produkty cyfrowe. Opowiedz mi, czego
            potrzebujesz, a dobierzemy rozwiązanie do Twojego pomysłu.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group bg-background p-7 transition-colors hover:bg-muted/40"
              >
                <div className="flex items-start justify-between">
                  <Icon className="size-5 text-muted-foreground transition-transform group-hover:scale-110" />

                  <span className="text-xs text-muted-foreground">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-12 text-lg font-medium tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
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
      </div>
    </section>
  );
}
