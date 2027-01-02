import Image from "next/image";
import { TAGLINE } from "./Brand";

// Runs while the HTML is parsed, before the intro is painted: skips it after the first visit in a session.
const skipScript = `try{var k="nayab-intro";if(sessionStorage.getItem(k)){document.documentElement.classList.add("intro-seen")}else{sessionStorage.setItem(k,"1")}}catch(e){}`;

const delay = (s: number) => ({ animationDelay: `${s}s` });

/**
 * Opening screen: the gold N, then the NAYAB SPACES wordmark, then Design | Construction | Interiors appear,
 * and the panel lifts to reveal the hero. CSS only, so it can never get stuck. Hidden with reduced motion and on
 * repeat visits in the same session.
 */
export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <div aria-hidden="true" className="intro tex-navy pointer-events-none fixed inset-0 z-[60] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Image src="/brand/nayab-mark.png" alt="" width={240} height={240} priority className="intro-word h-[clamp(64px,7vw,96px)] w-auto" style={delay(0.1)} />
          <Image
            src="/brand/nayab-wordmark.png"
            alt=""
            width={760}
            height={167}
            priority
            className="intro-word mt-[clamp(18px,2vw,26px)] h-[clamp(30px,3vw,42px)] w-auto"
            style={delay(0.4)}
          />
          <p className="mt-4 flex items-center font-display text-[clamp(10px,0.9vw,12px)] font-medium uppercase tracking-[0.2em] text-gold sm:tracking-[0.32em]">
            {TAGLINE.map((t, i) => (
              <span key={t} className="intro-word flex items-center" style={delay(0.7 + i * 0.2)}>
                {i > 0 && <span className="px-2 opacity-60 sm:px-3">|</span>}
                {t}
              </span>
            ))}
          </p>
        </div>
      </div>
    </>
  );
}
