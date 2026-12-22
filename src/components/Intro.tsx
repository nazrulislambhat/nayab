import { processSteps } from "@/lib/content";

// Runs while the HTML is parsed, before the intro is painted: skips it after the first visit in a session.
const skipScript = `try{var k="nayab-intro";if(sessionStorage.getItem(k)){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem(k,"1")}}catch(e){}`;

const words = processSteps.map((s) => s.title.split(" ")[0]);

/**
 * Opening screen: the four process words blur in, then the panel lifts to reveal the hero.
 * CSS only, so it can never get stuck. Hidden with reduced motion and on repeat visits.
 */
export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <div
        aria-hidden="true"
        className="intro pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-charcoal text-white"
      >
        <p className="flex flex-col text-[clamp(36px,3.4vw,60px)] leading-[1.08] tracking-[-0.03em]">
          {words.map((w, i) => (
            <span key={w} className="intro-word" style={{ animationDelay: `${0.15 + i * 0.22}s` }}>
              {w}
            </span>
          ))}
        </p>
      </div>
    </>
  );
}
