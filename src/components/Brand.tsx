import Image from "next/image";

type BrandProps = { className?: string; priority?: boolean };

/** Header lockup: the gold N, a hairline, then the NAYAB SPACES wordmark (the client's logo artwork). */
export function BrandLockup({ className = "", priority = false }: BrandProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image src="/brand/nayab-mark.png" alt="" width={240} height={240} priority={priority} className="h-[30px] w-auto" />
      <span aria-hidden="true" className="h-[26px] w-px bg-gold/60" />
      <Image src="/brand/nayab-wordmark.png" alt="" width={760} height={167} priority={priority} className="h-[22px] w-auto" />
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
