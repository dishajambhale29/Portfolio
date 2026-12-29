import { ArrowUp } from "lucide-react";
import { navItems, profile } from "../data/profile.js";
import { scrollToSection } from "../lib/scroll.js";
import { Logo } from "./Logo.jsx";
import { SocialLinks } from "./SocialLinks.jsx";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div className="sm:col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {profile.role} creating clean, responsive, and user-friendly web applications.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Navigate</p>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-sm text-ink hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Connect</p>
          <div className="mt-4">
            <SocialLinks />
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="mt-6 inline-flex items-center gap-2 text-sm text-ink hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted sm:px-6">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
