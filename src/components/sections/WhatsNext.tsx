import { SeedlingIcon } from "../icons";
import { container } from "../ui";

export default function WhatsNext() {
  return (
    <section id="next" className="pt-20 md:pt-24">
      <div className={container}>
        <div className="flex flex-col gap-5 rounded-3xl border-2 border-dashed border-line px-7 py-8 sm:flex-row sm:items-center md:px-10">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line">
            <SeedlingIcon />
          </span>
          <div>
            <h2 className="text-2xl font-extrabold">What&rsquo;s next</h2>
            <p className="mt-1.5 text-slate">
              A second product is on the workbench for 2027. We&rsquo;ll share it here when it&rsquo;s ready.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
