import { profile } from "../data/profile.js";

export function Logo() {
  return (
    <a href="#home" className="group inline-flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-md border border-line font-serif text-lg leading-none text-ink transition group-hover:border-accent">
        {profile.initials}
      </span>
      <span className="hidden text-sm font-medium tracking-tight text-ink min-[400px]:inline">
        {profile.name}
      </span>
    </a>
  );
}
