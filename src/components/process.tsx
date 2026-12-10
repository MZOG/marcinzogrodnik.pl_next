import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const steps = [
  {
    number: "01",
    title: "Opowiadasz o pomyśle",
    description:
      "Zaczynamy od krótkiej rozmowy. Nie musisz znać technologii ani mieć gotowej specyfikacji.",
  },
  {
    number: "02",
    title: "Ustalamy zakres",
    description:
      "Porządkujemy pomysł, wybieramy najważniejsze funkcje i określamy zakres pierwszej wersji.",
  },
  {
    number: "03",
    title: "Buduję",
    description:
      "Dostajesz gotowe rozwiązanie, które możesz wykorzystać w swoim biznesie lub rozwijać dalej.",
  },
];

export function ProcessSteps({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <div className="grid gap-4 lg:grid-cols-3 lg:gap-8">
      {steps.map((step) => (
        <div
          key={step.number}
          className="relative rounded-lg border bg-background p-6"
        >
          <span className="text-sm font-medium text-muted-foreground">
            {step.number}
          </span>

          <Heading className="mt-6 text-2xl font-medium tracking-tight">
            {step.title}
          </Heading>

          <p className="mt-4 max-w-sm leading-7 text-muted-foreground">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export function Process() {
  return (
    <section className="border-t bg-card" id="process">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-primary">
            Jak to działa
          </p>

          <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
            Od pomysłu do realizacji.
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Bez skomplikowanych procesów i niepotrzebnej dokumentacji.
            <span className="block">
              Zaczynamy od tego, co naprawdę chcesz osiągnąć.
            </span>
          </p>
        </div>

        <div className="mt-10 sm:mt-16">
          <ProcessSteps />
        </div>

        <Link
          href="/proces"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Jak wygląda współpraca krok po kroku
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
