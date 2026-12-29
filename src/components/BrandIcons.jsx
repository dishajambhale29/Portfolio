import github from "../assets/icons/github.svg?raw";
import linkedin from "../assets/icons/linkedin.svg?raw";

function SvgMark({ markup, className }) {
  return (
    <span
      className={`inline-block ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

export function GitHubIcon({ className = "h-4 w-4" }) {
  return <SvgMark markup={github} className={className} />;
}

export function LinkedInIcon({ className = "h-4 w-4" }) {
  return <SvgMark markup={linkedin} className={className} />;
}
