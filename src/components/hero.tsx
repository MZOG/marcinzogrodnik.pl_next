export function Hero() {
  return (
    <section className="flex flex-col justify-center px-6 py-8 lg:px-12 xl:px-20">
      <h1 className="max-w-xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
        Masz pomysł?
        <br />
        <span className="shimmer">Zbudujmy go.</span>
      </h1>

      <p className="mt-6 hidden max-w-lg text-lg leading-8 text-muted-foreground lg:block">
        Opowiedz mi, co chcesz stworzyć. Razem określimy zakres, najważniejsze
        funkcje i najlepszy sposób na realizację.
      </p>

      <div className="mt-8 hidden items-center gap-6 text-sm text-muted-foreground lg:flex">
        <span>01 Pomysł</span>
        <span className="text-border">-</span>
        <span>02 Zakres</span>
        <span className="text-border">-</span>
        <span>03 Realizacja</span>
      </div>
    </section>
  );
}
