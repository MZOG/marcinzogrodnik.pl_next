import { ArrowUp } from "lucide-react";

export function FinalCta() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="rounded-xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
          <p className="text-sm font-medium text-primary-foreground/70">
            Masz pomysł?
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
            Zbudujmy coś, co ma sens.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">
            Opowiedz mi, czego potrzebujesz. Kilka wiadomości wystarczy, żeby
            zacząć.
          </p>

          <a
            href="#chat"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-background px-6 text-sm font-medium text-foreground transition-opacity hover:opacity-90"
          >
            Opowiedz o swoim pomyśle
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
