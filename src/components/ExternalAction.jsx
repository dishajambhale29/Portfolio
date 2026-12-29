import { toast } from "sonner";
import { isConfiguredUrl } from "../data/profile.js";

const variants = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  icon: "btn btn-secondary btn-icon",
};

export function ExternalAction({
  href,
  label,
  file = "src/data/profile.js",
  variant = "secondary",
  children,
}) {
  const className = variants[variant] ?? variants.secondary;
  const configured = isConfiguredUrl(href);

  if (configured) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer noopener">
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      title={`Add your ${label} URL in ${file}`}
      aria-label={`${label}. This link is not set yet. Add it in ${file}.`}
      onClick={() => {
        toast.message(`${label} is not linked yet`, {
          description: `Add the URL in ${file}.`,
        });
      }}
    >
      {children}
    </button>
  );
}
