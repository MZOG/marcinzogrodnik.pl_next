import { ArrowUp } from "lucide-react";

export function FinalCta() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 xl:px-20">
        <div className="rounded-3xl border bg-black text-white px-6 py-16 text-center sm:px-12 sm:py-20">
          <p className="text-sm font-medium text-muted-foreground">
            Masz pomysł?
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Zbudujmy coś, co ma sens.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Opowiedz mi, czego potrzebujesz. Kilka wiadomości wystarczy, żeby
            zacząć.
          </p>

          <a
            href="#chat"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black transition-opacity hover:opacity-80"
          >
            Opowiedz o swoim pomyśle
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
