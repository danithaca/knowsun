import KnowsunLogo from "../KnowsunLogo";
import { container } from "../ui";

const LINKS = [
  { href: "#mikipage", label: "Mikipage" },
  { href: "#team", label: "Team" },
  { href: "#work", label: "Work with us" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-daylight/85 backdrop-blur-md">
      <nav className={`${container} flex items-center justify-between py-3.5`} aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <KnowsunLogo />
          Knowsun
        </a>
        <div className="flex items-center gap-7 text-[0.95rem] font-medium">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hidden text-slate transition-colors hover:text-ink md:inline">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-ink px-4 py-2 font-semibold text-white transition-colors hover:bg-[#1c3166]"
          >
            Say hello
          </a>
        </div>
      </nav>
    </header>
  );
}
