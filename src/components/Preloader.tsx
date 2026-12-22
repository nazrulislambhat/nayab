import { site } from "@/lib/site";

/**
 * Brief welcome screen that slides away on its own (CSS only, so it can never get stuck).
 * Skipped entirely when the visitor prefers reduced motion.
 */
export function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-ink text-white"
    >
      <p className="preloader-text text-[15px]">
        <span className="accent !text-brass">Welcome to</span> {site.name}
      </p>
    </div>
  );
}
