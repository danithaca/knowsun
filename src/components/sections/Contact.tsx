import { container, sectionHeading, textLink } from "../ui";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-slate/60 transition-colors focus:border-link focus:outline-none focus-visible:ring-2 focus-visible:ring-link/30";
const label = "mb-1.5 block text-sm font-semibold";

const TOPICS = ["Building something together", "Consulting", "Mikipage", "Something else"];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16`}>
        <div>
          <h2 className={sectionHeading}>Say hello</h2>
          <p className="mt-5 max-w-[28rem] text-lg text-slate">
            We read every message. For help using Mikipage itself, visit{" "}
            <a href="https://mikipage.com" className={textLink}>
              mikipage.com
            </a>
            .
          </p>
          <p className="mt-6 text-slate">
            Or email{" "}
            <a href="mailto:support@knowsun.com" className={textLink}>
              support@knowsun.com
            </a>
          </p>
        </div>

        <form action="https://formspree.io/f/mdawabla" method="POST" className="space-y-5">
          <input type="hidden" name="subject" value="knowsun.com: {{ topic }} from {{ name }}" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>
                Name
              </label>
              <input id="name" name="name" type="text" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="email" className={label}>
                Email
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="topic" className={label}>
              What&rsquo;s this about?
            </label>
            <select id="topic" name="topic" className={field} defaultValue={TOPICS[0]}>
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className={label}>
              Message
            </label>
            <textarea id="message" name="message" required rows={5} className={`${field} resize-y`} />
          </div>
          <button
            type="submit"
            className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white transition-colors hover:bg-[#1c3166]"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
