import { CompassIcon, TogetherIcon } from "../icons";
import { buttonPrimary, container, sectionHeading, textLink } from "../ui";

export default function WorkWithUs() {
  return (
    <section id="work" className="bg-morning py-20 md:py-28">
      <div className={container}>
        <h2 className={sectionHeading}>Work with us</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-14">
          <div className="rounded-3xl border border-line bg-white p-8 md:p-11">
            <TogetherIcon width={36} height={36} />
            <h3 className="mt-5 text-2xl font-extrabold md:text-3xl">Build something together</h3>
            <p className="mt-4 max-w-[34rem] text-lg text-slate">
              Have an idea, deep knowledge of a field, or a problem that deserves a product? We like getting
              involved early, as co-builders, co-founders, or a second pair of eyes.
            </p>
            <p className="mt-4 max-w-[34rem] text-lg text-slate">
              We especially want to meet people in Ann Arbor, Detroit, and across Michigan and the Midwest.
              If you&rsquo;re nearby, let&rsquo;s get coffee.
            </p>
            <a href="#contact" className={`mt-8 ${buttonPrimary}`}>
              Tell us your idea
            </a>
          </div>

          <div className="lg:pt-11">
            <CompassIcon width={32} height={32} />
            <h3 className="mt-5 text-xl font-bold">Consulting, now and then</h3>
            <p className="mt-3 text-slate">
              We occasionally take on AI and machine learning projects for small and mid-sized businesses,
              especially here in Michigan. If you have one in mind, ask.
            </p>
            <a href="#contact" className={`mt-5 inline-block ${textLink}`}>
              Ask about a project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
