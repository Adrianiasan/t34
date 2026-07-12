const facts = [
  { label: "Открыт", value: "23 августа 1989 года", note: "к 45-летию освобождения Комрата" },
  { label: "Расположение", value: "Сквер между ул. Шевченко и ул. Третьякова", note: "у западного выезда из города" },
  { label: "Категория", value: "Исторический памятник", note: "по данным Google Карт" },
  { label: "Оценка", value: "4,5 из 5", note: "31 отзыв на Google Картах" },
];

export function Monument() {
  return (
    <section id="monument" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <h2 className="font-display text-3xl text-ink sm:text-4xl">Монумент</h2>
      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
        Памятник установлен в сквере на западной окраине Комрата — именно там,
        где в ночь на 23 августа 1944 года разворачивался бой за город. Танк
        занял постамент 23 августа 1989 года, когда отмечалось 45-летие
        освобождения Комрата от немецко-фашистских войск. Сегодня это один из
        воинских мемориалов Гагаузии, доступный для посещения в любое время
        как открытая городская площадка.
      </p>
      <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="bg-bg-raised p-6">
            <p className="text-xs uppercase tracking-wider text-bronze">{f.label}</p>
            <p className="mt-2 font-display text-lg text-ink">{f.value}</p>
            <p className="mt-1 text-xs text-ink-soft">{f.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
