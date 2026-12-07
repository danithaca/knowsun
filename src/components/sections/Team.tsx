import { container, sectionHeading } from "../ui";

export default function Team() {
  return (
    <section id="team" className="py-20 md:py-28">
      <div className={`${container} grid items-center gap-12 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-16`}>
        <img
          src="/team/daniel.jpg"
          alt="Painted portrait of Daniel Zhou"
          width={480}
          height={480}
          className="mx-auto w-56 rounded-full ring-4 ring-sun/80 ring-offset-8 ring-offset-daylight md:w-full"
        />
        <div className="max-w-[40rem]">
          <h2 className={sectionHeading}>Who&rsquo;s behind it</h2>
          <p className="mt-6 text-lg text-slate">
            Daniel Zhou started Knowsun in Ann Arbor in 2011. For its first five years it built software
            for startups and wrote open-source tools for recommender systems. From 2016 the company was
            mostly quiet while Daniel worked on AI at Amazon Web Services. Now it builds its own products,
            starting with Mikipage.
          </p>

          <h3 className="mt-8 text-xl font-bold">Daniel Zhou, PhD</h3>
          <p className="text-slate">Founder</p>
          <p className="mt-3 text-slate">
            Daniel has worked on AI for more than 15 years. Over a decade at Amazon Web Services, he was on
            the launch teams of five AI services: Amazon Comprehend, Amazon Translate, Amazon Kendra, Amazon Q
            Business and Amazon Quick Suite. He earned his PhD in human-centered AI at the University of
            Michigan School of Information.
          </p>

          <p className="mt-6 border-l-2 border-sun pl-4 text-slate">
            Knowsun is independent, with no outside investors. Nobody outside the company can push us to
            sell, pivot or shut down a product you rely on, and the people who build Mikipage are the people
            who answer your email.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <span lang="zh" className="text-5xl leading-none font-bold text-ink" aria-hidden="true">
              智
            </span>
            <p className="text-sm text-slate">
              Our name comes from <span lang="zh">智</span>, &ldquo;wisdom&rdquo;: <span lang="zh">知</span>,
              to know, written above <span lang="zh">日</span>, the sun.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
