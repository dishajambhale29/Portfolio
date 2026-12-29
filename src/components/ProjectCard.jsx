import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { GitHubIcon } from "./BrandIcons.jsx";
import { ExternalAction } from "./ExternalAction.jsx";

export function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const reversed = index % 2 === 1;

  return (
    <article className="grid items-center gap-6 border-t border-line py-8 sm:gap-8 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      <div className={`min-w-0 overflow-hidden rounded-lg border border-line bg-surface lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-2 border-b border-line px-3.5 py-2 sm:px-4 sm:py-2.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-line" />
          <span className="ml-2 truncate font-mono text-[11px] text-muted">{project.previewLabel}</span>
        </div>
        <img
          src={project.image}
          alt={project.imageAlt}
          width="800"
          height="500"
          className="h-auto w-full"
          loading={index === 0 ? "eager" : "lazy"}
        />
      </div>
      <div className={`min-w-0 lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink sm:mt-3 sm:text-3xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-base">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <ExternalAction href={project.liveUrl} label={`${project.title} live demo`} file="src/data/projects.js" variant="primary">
            Live Demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ExternalAction>
          <ExternalAction href={project.githubUrl} label={`${project.title} GitHub`} file="src/data/projects.js">
            <GitHubIcon />
            GitHub
          </ExternalAction>
          <button
            type="button"
            className="btn btn-secondary"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? "Hide Details" : "View Details"}
          </button>
        </div>
        <div className={`grid ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} transition-[grid-template-rows] duration-300`}>
          <div id={detailsId} className="overflow-hidden" hidden={!open}>
            <ul className="mt-5 space-y-2 border-t border-line pt-5">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm text-ink">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
