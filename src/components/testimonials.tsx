import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const testimonials = [
  {
    quote:
      "Marcin wykazał się doskonałą znajomością narzędzi takich jak React, Next.js, JavaScript oraz innych technologii natywnych dla przeglądarek, CraftCMS, Builder.io i Vercel. Jego umiejętności programistyczne są na najwyższym poziomie, a pisanie zoptymalizowanego kodu pod kątem performance'u i accessibility nie stanowiło dla niego żadnego problemu.",
    name: "Bartosz Makoś",
    role: "CEO Loud Now Agency",
  },
  {
    quote:
      "Współpraca z Marcinem była wspaniała. W błyskawicznym tempie odpowiadał na wszystkie moje zapytania i zamieszczał kolejne elementy na stronie. W cierpliwy sposób tłumaczył na czym polega budowanie strony internetowej i na czym jako przedsiębiorca powinnam się skupić najbardziej. W stu procentach spełnił moje oczekiwania, zatem mogę go polecić jako świetnego fachowca!",
    name: "Karolina Jabłońska",
    role: "Właściciel Doradca Językowy",
  },
  {
    quote:
      "Współpracę z Panem Marcinem oceniam bardzo dobrze. Prowadzi moją stronę internetową oraz sklep, z którego jestem zadowolony. Zawsze świetnie doradzi i jest pomocny, kontakt na bieżąco i pełen profesjonalizm. Dziękuję za przejrzystą i nowoczesną stronkę.",
    name: "Grzegorz Gala",
    role: "Raypath Expert",
  },
  {
    quote:
      "Pan Marcin zgłosił się do mnie z ofertą nowej strony internetowej WordPress. Po wstępnej rozmowie dostałem grafikę, która bardzo mi się spodobała. Od razu przeszliśmy do realizacji. Pan Marcin doradził również jak nowa strona główna S.A.L-MET powinna wyglądać, aby dobrze się pozycjonowała w Google. Jestem w pełni zadowolony z pracy Pana Marcina i polecam jego usługi stron internetowych WordPress.",
    name: "Łukasz Andryszewski",
    role: "Właściciel S.A.L-MET",
  },
];

export function TestimonialsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {testimonials.map((testimonial) => (
        <article
          key={testimonial.name}
          className="flex flex-col rounded-xl border bg-card p-6 sm:p-7"
        >
          <blockquote className="flex-1 bg-transparent py-0 text-base leading-[1.7] text-foreground sm:text-[17px]">
            “{testimonial.quote}”
          </blockquote>

          <div className="mt-8 border-t pt-5">
            <div className="font-medium">{testimonial.name}</div>

            <div className="mt-1 text-sm text-muted-foreground">
              {testimonial.role}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="border-t" id="testimonials">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-primary">Opinie</p>

          <h2 className="text-[2rem] leading-[1.15] font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
            Nie musisz wierzyć mi na słowo.
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Kilka słów od osób i firm, z którymi miałem okazję współpracować.
          </p>
        </div>

        <div className="mt-10 sm:mt-16">
          <TestimonialsGrid />
        </div>

        <Link
          href="/opinie"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Wszystkie opinie
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
