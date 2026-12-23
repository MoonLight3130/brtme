import mark from "../assets/logo-mark.svg?raw";

interface LogoProps {
  variant?: "nav" | "hero";
  className?: string;
}

/**
 * Renders the official BR Technology logo mark verbatim without recoloring or distortion.
 */
export function Logo({ variant = "nav", className = "" }: LogoProps) {
  if (variant === "nav") {
    return (
      <a href="#top" className={`brand-link ${className}`.trim()} aria-label="BR Technology Home">
        <span
          className="brand-mark-nav"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: mark }}
        />
        <span className="brand-wordmark">
          <strong>BR</strong> <span>Technology</span>
        </span>
      </a>
    );
  }

  return (
    <div className={`hero-logo-lockup ${className}`.trim()}>
      <div className="hero-logo-halo" aria-hidden="true" />
      <div
        className="hero-logo-mark"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: mark }}
      />
    </div>
  );
}
