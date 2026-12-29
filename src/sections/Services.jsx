import { Globe, Layers, Monitor, Workflow } from "lucide-react";
import { Reveal } from "../components/Reveal.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { services } from "../data/services.js";

const iconMap = {
  Monitor,
  Layers,
  Globe,
  Workflow,
};

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-16 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="04 / SERVICES"
            headingId="services-heading"
            title="What I Can Do"
            description="Clean engineering and thoughtful UI implementation across frontend interfaces, backend APIs, and complete web applications."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] ?? Monitor;

            return (
              <Reveal key={service.title} delay={index * 0.05}>
                <article className="group h-full rounded-lg border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-md border border-line bg-canvas text-accent transition-colors group-hover:border-accent group-hover:bg-accent-soft">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium tracking-tight text-ink sm:mt-6 sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                    {service.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
