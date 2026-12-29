import { Reveal } from "../components/Reveal.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { skillGroups } from "../data/skills.js";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="02 / SKILLS"
            headingId="skills-heading"
            title="Technologies I Work With"
            description="A focused toolkit spanning responsive frontend engineering, Java backend services, relational databases, and everyday development tools."
          />
        </Reveal>

        <div className="mt-10 divide-y divide-line border-t border-b border-line sm:mt-14">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.04}>
              <div className="grid gap-4 py-6 sm:gap-6 sm:py-8 md:grid-cols-[12rem_1fr] md:items-start md:gap-10">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-base font-medium text-ink">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2 sm:gap-2.5" aria-label={`${group.title} skills`}>
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-xs text-ink transition-colors hover:border-accent sm:gap-2.5 sm:px-3.5 sm:py-2 sm:text-sm"
                    >
                      <span
                        className="grid h-6 min-w-6 place-items-center rounded bg-accent-soft px-1.5 font-mono text-[10px] font-medium text-accent"
                        aria-hidden="true"
                      >
                        {item.mark}
                      </span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
