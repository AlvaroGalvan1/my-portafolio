import type { Locale } from "@/content/i18n";
import { workContent } from "./work.content";

// Four jobs, newest first, after the story has shown them on the map. One
// row each: the company and role on the left, what it is, what I did and
// the stack on the right. On a phone the two sides stack.
export default function Work({ lang }: { lang: Locale }) {
  const copy = workContent[lang];

  return (
    <section id="work" className="px-6 py-16 sm:px-16">
      <div className="mx-auto max-w-5xl text-brand-maroon">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold sm:text-4xl">{copy.heading}</h2>
        <ol className="mt-8">
          {copy.jobs.map((job) => (
            <li key={job.org} className="grid gap-4 border-t border-brand-maroon/15 py-8 md:grid-cols-[16rem_1fr] md:gap-10">
              <div>
                <h3 className="text-xl font-bold">{job.org}</h3>
                <p className="mt-1 text-sm text-brand-maroon/70">{job.role}</p>
              </div>
              <div>
                <p className="text-base font-medium leading-relaxed">{job.about}</p>
                <ul className="mt-3 list-['–_'] space-y-1.5 pl-5 text-sm leading-relaxed">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul aria-label={copy.stackLabel} className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((tool) => (
                    <li key={tool} className="border border-brand-maroon/30 px-2 py-0.5 text-xs">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
