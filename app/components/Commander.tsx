import { StarIcon, WreathIcon } from "./icons";

const tally = [
  { value: "2", label: "танка противника" },
  { value: "4", label: "тяжёлых орудия" },
  { value: "30", label: "автомашин с грузами" },
  { value: "70", label: "повозок" },
  { value: "200+", label: "солдат и офицеров" },
];

export function Commander() {
  return (
    <section id="tretyakov" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Гвардии младший лейтенант Николай Третьяков
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            Один из четырёх экипажей, прорвавшихся в Комрат в ночь на 23
            августа 1944 года, вёл гвардии младший лейтенант Николай
            Николаевич Третьяков — командир танка 36-й гвардейской танковой
            бригады, входившей в состав 4-го гвардейского механизированного
            корпуса генерала В. И. Жданова.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            В уличном бою экипаж Третьякова нанёс противнику значительный
            урон, удержав захваченный рубеж до подхода основных сил бригады.
            За этот бой Николай Третьяков был удостоен звания Героя
            Советского Союза. В его честь памятник в Комрате в источниках
            называют «танком Третьякова».
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-bg-raised p-6">
          <div className="mb-4 flex items-center gap-2 text-bronze">
            <WreathIcon className="h-6 w-6" />
            <StarIcon className="h-4 w-4" />
            <span className="text-xs uppercase tracking-wider">Боевой счёт экипажа</span>
          </div>
          <dl className="grid grid-cols-2 gap-5">
            {tally.map((t) => (
              <div key={t.label}>
                <dt className="font-display text-3xl text-ink">{t.value}</dt>
                <dd className="mt-1 text-xs text-ink-soft">{t.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-ink-soft/80">
            уничтожено экипажем в ходе прорыва и уличного боя за Комрат, по
            данным исторических материалов о бое.
          </p>
        </div>
      </div>
    </section>
  );
}
