const MAPS_URL =
  "https://www.google.com/maps/place/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BD%D0%B8%D0%BA+%D0%A2-34/@46.3048177,28.6261431,377m/data=!3m1!1e3!4m6!3m5!1s0x40b621d403564979:0xae099278494be381!8m2!3d46.3048108!4d28.6256699!16s%2Fg%2F11s768_crb";

const EMBED_URL =
  "https://www.google.com/maps?q=46.3048108,28.6256699&z=17&output=embed";

export function Visit() {
  return (
    <section id="visit" className="bg-bg-raised">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="font-display text-3xl text-ink sm:text-4xl">Как добраться</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-bronze">Адрес</p>
              <p className="mt-1 text-[15px] text-ink">8J3G+W7, Комрат, Молдова</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-bronze">Координаты</p>
              <p className="mt-1 text-[15px] text-ink">46.30481, 28.62567</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-bronze">Режим посещения</p>
              <p className="mt-1 text-[15px] text-ink">Открытая площадка, доступна круглосуточно</p>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-olive px-6 py-3 text-sm font-medium text-[#f3efe4] transition-colors hover:bg-olive-deep"
            >
              Открыть карточку места в Google Картах
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line">
            <iframe
              title="Карта: расположение памятника Т-34 в Комрате"
              src={EMBED_URL}
              className="h-72 w-full sm:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
