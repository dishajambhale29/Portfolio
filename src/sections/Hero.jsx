import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CodePanel } from "../components/CodePanel.jsx";
import { SocialLinks } from "../components/SocialLinks.jsx";
import { profile } from "../data/profile.js";


export function Hero() {
  const reduce = useReducedMotion();
  const [downloading, setDownloading] = useState(false);

  const handleResumeDownload = async () => {
    setDownloading(true);
    try {
      const response = await fetch(profile.resume, { method: "HEAD" });
      const contentType = response.headers.get("content-type") ?? "";

      if (!response.ok || !contentType.includes("pdf")) {
        toast.message("Resume file not added yet", {
          description: "Place your PDF at public/resume.pdf to enable downloads.",
        });
        return;
      }

      const link = document.createElement("a");
      link.href = profile.resume;
      link.download = `${profile.name}-Resume.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      toast.message("Resume file not added yet", {
        description: "Place your PDF at public/resume.pdf to enable downloads.",
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="scroll-mt-16 border-b border-line"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <motion.div
          className="min-w-0 lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              Hello, I'm {profile.name}
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-serif text-4xl font-medium tracking-tight text-ink sm:mt-6 sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            Building Digital Experiences{" "}
            <span className="italic text-accent">Through Code.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base lg:text-lg">
            I'm a {profile.role} passionate about creating clean, responsive, and user-friendly
            web applications.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#projects" className="btn btn-primary w-full sm:w-auto">
              View My Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleResumeDownload}
              disabled={downloading}
              className="btn btn-secondary w-full sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {downloading ? "Checking…" : "Download Resume"}
            </button>
            <a href="#contact" className="btn btn-secondary w-full sm:w-auto">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
            <SocialLinks />
            <span className="text-xs text-muted">{profile.location}</span>
          </div>
        </motion.div>

        <motion.div
          className="min-w-0 lg:col-span-5"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <CodePanel />
        </motion.div>
      </div>
    </section>
  );
}
