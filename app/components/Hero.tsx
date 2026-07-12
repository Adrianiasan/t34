import { StarIcon, TankIcon } from "./icons";

const MAPS_URL =
  "https://www.google.com/maps/place/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA+%D0%A2-34/@46.3048177,28.6261431,377m/data=!3m1!1e3!4m6!3m5!1s0x40b621d403564979:0xae099278494be381!8m2!3d46.3048108!4d28.6256699!16s%2Fg%2F11s768_crb";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-olive-deep text-[#f3efe4]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
        <TankIcon className="absolute -right-10 bottom-4 h-40 w-auto text-[#f3efe4] sm:h-56" />
      </div>
      <div className="relative mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <p className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-bronze-soft">
          <StarIcon className="h-3.5 w-3.5" />
          Гагаузия · город Комрат
        </p>
        <h1 className="font-display text-4xl leading-tight sm:text-6xl">
          Танк Третьякова
        </h1>
        <p className="mt-3 max-w-2xl font-display text-xl text-[#e7dfc9] sm:text-2xl">
          Памятник-танк Т-34 в честь освобождения Комрата, август 1944 года
        </p>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#dcd4bc]">
          У западного выезда из города, там, где вечером 22 августа 1944 года
          четыре экипажа 36-й гвардейской танковой бригады первыми прорвались
          в оккупированный Комрат, с 1989 года стоит на постаменте танк Т-34.
          Он хранит память о гвардии младшем лейтенанте Николае Третьякове и
          его товарищах.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-bronze px-6 py-3 text-sm font-medium text-olive-deep transition-colors hover:bg-bronze-soft"
          >
            Проложить маршрут
          </a>
          <a
            href="#battle"
            className="rounded-full border border-[#dcd4bc]/40 px-6 py-3 text-sm font-medium text-[#f3efe4] transition-colors hover:border-[#dcd4bc]/80"
          >
            Читать историю боя
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#e7dfc9]">
          <span className="flex items-center gap-1">
            <span className="text-bronze-soft">★★★★</span>
            <span className="text-[#e7dfc9]/50">★</span>
            <span className="ml-1">4,5 · 31 отзыв на Google Картах</span>
          </span>
          <span className="text-[#e7dfc9]/60">Категория: исторический памятник</span>
        </div>
      </div>
    </section>
  );
}
