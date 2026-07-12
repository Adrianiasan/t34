const events = [
  {
    date: "20 августа 1944",
    title: "Начало Ясско-Кишинёвской операции",
    text: "Ударные группировки 2-го и 3-го Украинских фронтов переходят в наступление против группы армий «Южная Украина».",
  },
  {
    date: "22 августа, вечер",
    title: "Выход к Комрату",
    text: "Советские танки и мотопехота подходят к Комрату, где в это время располагался штаб 6-й немецкой армии.",
  },
  {
    date: "22 августа, 22:00",
    title: "Прорыв четырёх танков",
    text: "Четыре танка 36-й гвардейской танковой бригады получают задачу под покровом ночи ворваться в город, выйти на его западную окраину и отрезать гарнизону путь отхода за реку Прут.",
  },
  {
    date: "Ночь на 23 августа",
    title: "Бой в городе",
    text: "Экипажи на полном ходу врываются в Комрат и завязывают бой, несколько часов сдерживая значительно превосходящие силы противника до подхода основных частей.",
  },
  {
    date: "23 августа 1944",
    title: "Освобождение Комрата",
    text: "Город полностью освобождён. Спустя 45 лет, день в день, на месте прорыва открыт памятник танку.",
  },
];

export function Battle() {
  return (
    <section id="battle" className="bg-bg-raised">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="font-display text-3xl text-ink sm:text-4xl">Бой за Комрат</h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
          Освобождение Комрата стало частью Ясско-Кишинёвской операции —
          одной из крупнейших наступательных операций Красной армии в 1944
          году, приведшей к разгрому немецко-румынской группировки в Молдавии.
        </p>
        <ol className="mt-10 space-y-8 border-l border-line pl-6">
          {events.map((e) => (
            <li key={e.title} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-bg-raised bg-bronze" />
              <p className="text-xs uppercase tracking-wider text-bronze">{e.date}</p>
              <h3 className="mt-1 font-display text-xl text-ink">{e.title}</h3>
              <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
