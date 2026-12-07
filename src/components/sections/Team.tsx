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
          <h3 className="mt-8 text-xl font-bold">Daniel Zhou, PhD</h3>
          <p className="text-slate">Founder</p>
          <p className="mt-3 text-slate">
            Daniel has worked on AI for more than 15 years. He spent the last decade at Amazon Web Services,
            where he launched or led AWS Comprehend, AWS Translate, AWS Kendra, Amazon Q Business and Quick
            Suite. Before that he earned a PhD in human-centered AI at the University of Michigan School of
            Information. Now he builds his own products in Ann Arbor.
          </p>
          <p className="mt-6 border-l-2 border-sun pl-4 text-slate">
            Knowsun is small on purpose. AI lets a few people build and run real products, and we&rsquo;d
            rather stay close to the people who use them.
          </p>
        </div>
      </div>
    </section>
  );
}
