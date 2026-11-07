const testimonials = [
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

export function Testimonials() {
  return (
    <section className="border-t" id="testimonials">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 xl:px-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium text-muted-foreground">
            Opinie
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Nie musisz wierzyć mi na słowo.
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Kilka słów od osób i firm, z którymi miałem okazję współpracować.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex flex-col rounded-2xl border bg-card p-7"
            >
              <blockquote className="flex-1 bg-transparent py-0 text-[15px] leading-7 text-muted-foreground">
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
      </div>
    </section>
  );
}
