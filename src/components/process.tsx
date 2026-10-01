const steps = [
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

export function Process() {
  return (
    <section className="border-t" id="process">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 xl:px-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-muted-foreground">
            Jak to działa
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Od pomysłu do realizacji.
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Bez skomplikowanych procesów i niepotrzebnej dokumentacji.
            <span className="block">
              Zaczynamy od tego, co naprawdę chcesz osiągnąć.
            </span>
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative bg-white border p-5 rounded-xl"
            >
              <span className="text-sm font-medium text-muted-foreground">
                {step.number}
              </span>

              <h3 className="mt-6 text-2xl font-medium tracking-tight">
                {step.title}
              </h3>

              <p className="mt-4 max-w-sm leading-7 text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
