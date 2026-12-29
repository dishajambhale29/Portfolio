import { GitHubIcon, LinkedInIcon } from "./BrandIcons.jsx";
import { ExternalAction } from "./ExternalAction.jsx";
import { profile } from "../data/profile.js";

export function SocialLinks() {
  return (
    <div className="flex items-center gap-2">
      <ExternalAction href={profile.github} label="GitHub" variant="icon">
        <GitHubIcon />
      </ExternalAction>
      <ExternalAction href={profile.linkedin} label="LinkedIn" variant="icon">
        <LinkedInIcon />
      </ExternalAction>
    </div>
  );
}
