import Image from "next/image";

type BrandProps = { className?: string; priority?: boolean };

/** The tagline that goes with every logo, always in this order. */
export const TAGLINE = ["Design", "Construction", "Interiors"] as const;

export function Tagline({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-medium uppercase ${className}`}>
      {TAGLINE.map((t, i) => (
        <span key={t}>
          {i > 0 && <span className="px-[0.5em] opacity-60">|</span>}
          {t}
        </span>
      ))}
    </span>
  );
}

/** Header lockup: the gold N, a hairline, then the NAYAB SPACES wordmark over the tagline (the client's logo artwork). */
export function BrandLockup({ className = "", priority = false }: BrandProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src="/brand/nayab-mark.png" alt="" width={240} height={240} priority={priority} className="h-[34px] w-auto" />
      <span aria-hidden="true" className="h-[30px] w-px bg-gold/60" />
      <span className="flex flex-col items-start gap-[5px]">
        <Image src="/brand/nayab-wordmark.png" alt="" width={760} height={167} priority={priority} className="h-[19px] w-auto" />
        <Tagline className="text-[7px] leading-none tracking-[0.12em] text-ivory/80 sm:text-[7.5px] sm:tracking-[0.2em]" />
      </span>
    </span>
  );
}

/** Full stacked logo with the tagline, for the footer. */
export function BrandLogo({ className = "" }: BrandProps) {
  return (
    <Image
      src="/brand/nayab-logo.png"
      alt="Nayab Spaces: Design, Construction, Interiors"
      width={1300}
      height={988}
      sizes="220px"
      className={className}
    />
  );
}
