import KnowsunLogo from "../KnowsunLogo";
import { container } from "../ui";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${container} flex flex-col gap-4 py-10 text-sm text-slate sm:flex-row sm:items-center sm:justify-between`}>
        <p className="flex items-center gap-2.5">
          <KnowsunLogo size={22} />
          &copy; 2011&ndash;{new Date().getFullYear()} Knowsun LLC, Ann Arbor, Michigan
        </p>
        <div className="flex gap-6">
          <a href="https://mikipage.com" className="hover:text-ink">
            Mikipage
          </a>
          <a href="mailto:support@knowsun.com" className="hover:text-ink">
            support@knowsun.com
          </a>
        </div>
      </div>
    </footer>
  );
}
