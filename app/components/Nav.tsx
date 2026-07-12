import { StarIcon } from "./icons";

const links = [
  { href: "#monument", label: "Монумент" },
  { href: "#battle", label: "Бой за Комрат" },
  { href: "#tretyakov", label: "Третьяков" },
  { href: "#tank", label: "Судьба танка" },
  { href: "#visit", label: "Как добраться" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3">
        <a href="#top" className="flex items-center gap-2 font-display text-lg tracking-wide text-ink">
          <StarIcon className="h-4 w-4 text-bronze" />
          Танк Третьякова
        </a>
        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
