import { TankIcon } from "./icons";

export function TankJourney() {
  return (
    <section id="tank" className="bg-olive-deep text-[#f3efe4]">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="flex items-center gap-3">
          <TankIcon className="h-8 w-auto text-bronze-soft" />
          <h2 className="font-display text-3xl sm:text-4xl">От Москвы до постамента</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="border-l-2 border-bronze-soft/60 pl-4">
            <p className="text-xs uppercase tracking-wider text-bronze-soft">Шаг 1</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#e7dfc9]">
              Танк Т-34, выбранный для памятника, был переправлен из Москвы в
              Болградский военный гарнизон.
            </p>
          </div>
          <div className="border-l-2 border-bronze-soft/60 pl-4">
            <p className="text-xs uppercase tracking-wider text-bronze-soft">Шаг 2</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#e7dfc9]">
              Из Болграда в Комрат машина своим ходом прошла последний участок
              пути — на собственном двигателе, как и в 1944 году.
            </p>
          </div>
          <div className="border-l-2 border-bronze-soft/60 pl-4">
            <p className="text-xs uppercase tracking-wider text-bronze-soft">Шаг 3</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#e7dfc9]">
              23 августа 1989 года, к 45-летию освобождения города, танк въехал
              на постамент — открытие памятника завершило церемонию.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
