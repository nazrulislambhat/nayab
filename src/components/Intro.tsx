import { Reveal } from "./Reveal";

export function Intro() {
  return (
    <Reveal as="section" className="container-site grid gap-16 py-[150px] lg:grid-cols-3">
      <p className="eyebrow text-brass-dark">
        Nayab — <span className="normal-case italic tracking-[0.04em]">rare, precious</span>
      </p>
      <p className="font-display text-[clamp(30px,3.2vw,46px)] leading-[1.25] lg:col-span-2">
        We design for the few who want less, but better. Every room begins with how you live in it, then every
        surface, seam and fixture is drawn to fit —{" "}
        <span className="italic text-brass-dark">no catalogue, no shortcuts.</span>
      </p>
    </Reveal>
  );
}
