import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link
      to="/"
      hash=""
      className="flex items-center gap-2.5 rounded-sm text-2xl font-medium tracking-tight text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8">
        <rect width="32" height="32" rx="10" className="fill-primary" />
        <rect x="13" y="6.5" width="6" height="19" rx="3" className="fill-primary-foreground" />
        <rect x="6.5" y="13" width="19" height="6" rx="3" className="fill-primary-foreground" />
        <circle cx="24" cy="8" r="2.6" className="fill-sage-deep" />
      </svg>
      NovaCare
    </Link>
  );
}
