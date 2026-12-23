type LogoMarkProps = {
  className?: string;
};

/** The "N" tile path on a 32-unit grid. The letter is cut out of the tile, so it shows whatever is behind it. */
export const LOGO_MARK_PATH =
  "M0 0H32V32H0Z M9 8H12.5L19.5 18.8V8H23V24H19.5L12.5 13.2V24H9Z";

/** Square tile with the N cut out, drawn in the current text colour. */
export function LogoMark({ className = "" }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      <path d={LOGO_MARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className = "" }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-[0.7em] font-sans font-normal uppercase tracking-[0.14em] ${className}`}>
      <LogoMark className="h-[1.6em] w-[1.6em] shrink-0" />
      <span>
        Nayab<span className="font-light opacity-60"> Spaces</span>
      </span>
    </span>
  );
}
