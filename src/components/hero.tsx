export function Hero() {
  return (
    <section className="flex flex-col justify-center py-8 lg:py-12">
      <h1 className="mb-5 max-w-xl text-sm font-medium text-primary">
        Tworzenie stron internetowych i aplikacji na zamówienie
      </h1>

      <p className="max-w-xl text-[2.75rem] leading-[1.05] font-medium tracking-[-0.045em] sm:text-6xl lg:text-7xl">
        Masz pomysł?
        <br />
        <span className="text-primary">Zbudujmy go.</span>
      </p>

      <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground lg:text-lg lg:leading-8">
        Projektuję i koduję szybkie strony internetowe dla firm, landing page
        oraz aplikacje webowe w Next.js i WordPress.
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
