/** Brand-evocative PLDT mark (navy triangle swirl + red accent) and wordmark. */

export function PldtMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M24 6.5l14.7 25.6a2.2 2.2 0 0 1-1.9 3.3H11.2a2.2 2.2 0 0 1-1.9-3.3z"
        fill="#1b2ba0"
      />
      <path d="M24 15.5l8 14-8 4.4-8-4.4z" fill="#fff" />
      <path d="M24 15.5l8 14-8 4.4z" fill="#e2231a" />
      <circle cx="24" cy="26" r="2.6" fill="#1b2ba0" />
    </svg>
  );
}

export default function PldtLogo({
  subtitle,
  className = "",
}: {
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-center gap-2">
        <PldtMark className="h-10 w-10" />
        <span className="text-3xl font-extrabold tracking-tight text-pldt-navy">PLDT</span>
      </div>
      {subtitle && (
        <span className="mt-0.5 text-sm font-semibold text-pldt-navy/80">{subtitle}</span>
      )}
    </div>
  );
}
