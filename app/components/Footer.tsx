import { MedalRibbon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-olive-deep text-[#dcd4bc]">
      <MedalRibbon className="h-2 w-full text-bronze-soft" />
      <div className="mx-auto max-w-5xl px-6 py-10 text-sm">
        <p className="max-w-2xl leading-relaxed">
          Некоммерческий информационный проект, посвящённый памяти воинов,
          освобождавших Комрат в августе 1944 года.
        </p>
        <p className="mt-4 text-xs text-[#dcd4bc]/70">
          Источники: описание боя и истории установки памятника — по
          материалам проекта{" "}
          <a
            href="https://1941-1945.md/map/gagauziya/monuments/37/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-bronze-soft/60 underline-offset-2 hover:text-[#f3efe4]"
          >
            «Молдавия в Великой Отечественной войне» (1941-1945.md)
          </a>
          , на основе конкурсной краеведческой работы Д. Куюжуклу (2021).
          Рейтинг и категория места — по данным Google Карт на дату публикации.
        </p>
        <p className="mt-4 text-xs text-[#dcd4bc]/70">
          made by{" "}
          <a
            href="https://cv-eight-sooty-91.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-bronze-soft/60 underline-offset-2 hover:text-[#f3efe4]"
          >
            scarletwond
          </a>
        </p>
      </div>
    </footer>
  );
}
