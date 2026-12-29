import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navItems } from "../data/profile.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { Logo } from "./Logo.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";

export function Navbar() {
  const [active, setActive] = useActiveSection(navItems.map((item) => item.id));
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    menuRef.current?.querySelector("a")?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const linkClass = (id, mobile = false) => {
    const current = active === id;
    if (mobile) {
      return `block rounded-md px-3 py-2.5 text-base transition-colors ${current ? "bg-accent-soft font-medium text-ink" : "text-muted hover:bg-surface hover:text-ink"}`;
    }
    return `whitespace-nowrap text-sm transition-colors ${current ? "font-medium text-ink" : "text-muted hover:text-ink"}`;
  };

  return (
    <header ref={headerRef} className="site-header sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
        <Logo />
        <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={linkClass(item.id)}
              aria-current={active === item.id ? "page" : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-6">
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary hidden sm:inline-flex">
            Let's Talk
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="btn btn-secondary btn-icon lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            ref={menuRef}
            id="mobile-navigation"
            aria-label="Mobile"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas px-4 py-4 sm:px-6 lg:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={linkClass(item.id, true)}
                    aria-current={active === item.id ? "page" : undefined}
                    onClick={() => {
                      setActive(item.id);
                      setOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary mt-4 w-full sm:hidden" onClick={() => setOpen(false)}>
              Let's Talk
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
