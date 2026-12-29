import { ProjectCard } from "../components/ProjectCard.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";
import { projects } from "../data/projects.js";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="03 / PROJECTS"
            headingId="projects-heading"
            title="Featured Projects"
            description="Selected applications demonstrating full stack architecture, responsive UI design, and practical problem solving."
          />
        </Reveal>

        <div className="mt-8 border-b border-line sm:mt-12">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={0.04}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
