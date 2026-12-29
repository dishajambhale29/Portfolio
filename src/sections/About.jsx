import { Code2, GraduationCap, Layers, Lightbulb } from "lucide-react";
import { Reveal } from "../components/Reveal.jsx";
import { SectionHeading } from "../components/SectionHeading.jsx";

const highlights = [
  {
    title: "BSc IT Graduate",
    description: "Solid academic grounding in software engineering, databases, and web technologies.",
    icon: GraduationCap,
  },
  {
    title: "Full Stack Development",
    description: "Connecting React interfaces with Java, Spring Boot, REST APIs, and MySQL.",
    icon: Layers,
  },
  {
    title: "Frontend Development",
    description: "Accessible, responsive layouts with clean typography and consistent spacing.",
    icon: Code2,
  },
  {
    title: "Problem Solving",
    description: "Breaking complex workflows into clear, maintainable components and APIs.",
    icon: Lightbulb,
  },
];

const pillars = [
  {
    label: "Background",
    text: "I completed my BSc in Information Technology with a strong interest in how well-structured software solves everyday operational problems.",
  },
  {
    label: "Development Approach",
    text: "I focus on semantic markup, modular React components, predictable backend APIs, and interfaces that stay fast and easy to use on every screen.",
  },
  {
    label: "Learning Mindset",
    text: "I steadily sharpen my fundamentals in Java, Spring Boot, modern React patterns, and relational database design through hands-on projects.",
  },
  {
    label: "Career Goals",
    text: "I'm looking to join a collaborative engineering team where I can contribute to production web applications and keep growing as a full stack developer.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-b border-line"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="01 / ABOUT"
            headingId="about-heading"
            title="About Me"
            description="I'm a BSc IT graduate and aspiring Full Stack Developer who enjoys transforming ideas into functional digital experiences. I work with modern frontend technologies and Java-based backend development to build practical, responsive, and user-friendly applications."
          />
        </Reveal>

        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="min-w-0 lg:col-span-7" delay={0.05}>
            <dl className="divide-y divide-line border-t border-b border-line">
              {pillars.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase sm:pt-1">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-ink sm:text-[0.95rem]">
                    {item.text}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="min-w-0 lg:col-span-5" delay={0.1}>
            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1">
              {highlights.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="flex gap-3.5 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent/50 sm:gap-4 sm:p-5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-canvas text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
