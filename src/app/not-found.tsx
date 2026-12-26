import type { Metadata } from "next";
import Link from "next/link";
import { BrandLockup } from "@/components/Brand";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="tex-navy gutter flex min-h-svh flex-col justify-between py-8">
      <Link href="/" aria-label="Nayab Spaces home" className="self-start">
        <BrandLockup />
      </Link>
      <div className="flex max-w-[720px] flex-col gap-8">
        <h1 className="display">This page doesn’t exist</h1>
        <p className="max-w-[440px] text-[17px] leading-[1.5] text-ivory/75">
          The link may be old or mistyped. Everything about the studio, our projects and how to start one is on the
          home page.
        </p>
        <Link href="/" className="btn btn-gold self-start">
          Back to the home page <span className="btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
      <span />
    </main>
  );
}
