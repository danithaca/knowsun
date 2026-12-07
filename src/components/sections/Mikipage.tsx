import BrowserFrame from "../BrowserFrame";
import { ExportIcon, ExternalIcon, NoteKeptIcon, PeopleIcon } from "../icons";
import { buttonPrimary, container, sectionHeading } from "../ui";

/* Feature copy is Mikipage's own (project_miki landing page). */
const FEATURES = [
  {
    Icon: PeopleIcon,
    title: "Made for sharing",
    body: "Start on your own. When you're ready, invite family or friends.",
  },
  {
    Icon: NoteKeptIcon,
    title: "AI never touches your notes",
    body: "AI writes its own pages and leaves your notes as you wrote them, unless you ask.",
  },
  {
    Icon: ExportIcon,
    title: "Your data stays yours",
    body: "Notes are plain Markdown. Export everything with one button, on every plan.",
  },
];

export default function Mikipage() {
  return (
    <section id="mikipage" className="bg-morning py-20 md:py-28">
      <div className={container}>
        <p className="mb-12 inline-flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-2 text-[0.95rem] text-slate sm:rounded-full">
          <span className="h-2 w-2 shrink-0 rounded-full bg-sun" aria-hidden="true" />
          Found us through Mikipage? You&rsquo;re in the right place. Knowsun LLC makes and runs it.
        </p>

        <div className="grid items-center gap-14 lg:grid-cols-[5fr_7fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <img src="/mikipage/logo-mark.svg" alt="" width={36} height={36} />
              <span className="font-display text-2xl font-bold tracking-tight">
                <span className="text-[#00274C]">Miki</span>
                <span className="text-[#6B6B6B]">page</span>
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-sm font-medium text-slate ring-1 ring-line">
                Public beta
              </span>
            </div>

            <h2 className={`mt-6 ${sectionHeading}`}>Never organize your notes again.</h2>
            <p className="mt-5 max-w-[34rem] text-lg text-slate">
              Mikipage is our first product. Write on your own or with family and friends. AI finds what you
              need and gathers each topic into a page.
            </p>

            <ul className="mt-9 space-y-6">
              {FEATURES.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="mt-0.5 shrink-0 text-ink" />
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-slate">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a href="https://mikipage.com" className={`mt-10 ${buttonPrimary}`}>
              Try Mikipage free
              <ExternalIcon />
            </a>
          </div>

          <BrowserFrame address="mikipage.com">
            <video
              className="block aspect-video w-full bg-white"
              controls
              preload="none"
              playsInline
              poster="/mikipage/poster.jpg"
              aria-label="Mikipage demo video, about one minute, with captions"
            >
              <source src="/mikipage/demo.mp4" type="video/mp4" />
              <track kind="captions" src="/mikipage/demo.en.vtt" srcLang="en" label="English" default />
            </video>
          </BrowserFrame>
        </div>
      </div>
    </section>
  );
}
