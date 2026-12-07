import SunMotif from "../SunMotif";
import { ExternalIcon } from "../icons";
import { buttonPrimary, container, textLink } from "../ui";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-sun">
      <div className={`${container} relative z-10 pt-32 pb-[clamp(15rem,30vw,21rem)] md:pt-40 lg:pb-28`}>
        <h1 className="max-w-[13ch] text-[clamp(2.75rem,6.5vw,4.75rem)] font-extrabold">
          We make small, useful software with AI.
        </h1>
        <p className="mt-7 max-w-[36rem] text-lg text-slate md:text-xl">
          Knowsun is an independent software studio in Ann Arbor, Michigan. Our first product is Mikipage,
          the notes app where AI does the organizing.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a href="https://mikipage.com" className={buttonPrimary}>
            Visit Mikipage
            <ExternalIcon />
          </a>
          <a href="#work" className={textLink}>
            Work with us
          </a>
        </div>
      </div>

      {/* The sun sits on the horizon (this section's amber bottom border). */}
      <div
        className="pointer-events-none absolute bottom-0 right-[-18vw] w-[min(110vw,30rem)] translate-y-[42%] sm:right-[-6vw] md:right-[-2vw] md:w-[clamp(26rem,50vw,42rem)] lg:right-[-1vw] lg:w-[clamp(30rem,44vw,44rem)]"
      >
        <div className="sun-rise">
          <SunMotif className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
