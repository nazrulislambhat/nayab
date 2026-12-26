/**
 * Footer "construction crew" animation: the building section is laid out, a tower crane lowers the floor
 * slabs, workers walk and climb, windows are fitted with sparks, then the crane leaves and the lights come on.
 * Everything is drawn into one SVG and driven by a single time value, so any frame can be rendered with
 * renderAt(t). Geometry matches the static drawing in drawings.ts (viewBox 1440 wide, ground at y 370).
 */

const NS = "http://www.w3.org/2000/svg";
const GOLD = "#CA9F56";
const IV = "#F1EADF";
const g = 370;
const x0 = 320;
const x1 = 1280;
const f = 150;

export const BUILD_VIEWBOX = "0 -170 1440 590";

type Attrs = Record<string, string | number>;
type Pose = (phase: number, walk: boolean, climb: boolean) => void;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const io = (v: number) => {
  const c = clamp(v);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const lerp = (a: number, b: number, v: number) => a + (b - a) * v;
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

export function mountBuildAnimation(svg: SVGSVGElement, uid: string) {
  svg.replaceChildren();
  const lengths = new WeakMap<SVGPathElement, number>();

  function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs, parent: Element = svg): SVGElementTagNameMap[K] {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, String(attrs[k]));
    parent.appendChild(e);
    return e;
  }
  function P(d: string, parent: Element, extra: Attrs = {}) {
    const e = el("path", { d, ...extra }, parent);
    const len = e.getTotalLength();
    lengths.set(e, len);
    e.style.strokeDasharray = String(len);
    e.style.strokeDashoffset = String(len);
    return e;
  }
  function draw(e: SVGPathElement, v: number) {
    const len = lengths.get(e) ?? 0;
    e.style.strokeDashoffset = String(len * (1 - clamp(v)));
  }
  function typeText(e: SVGTextElement, full: string, v: number) {
    e.textContent = full.slice(0, Math.round(full.length * clamp(v)));
  }

  const defs = el("defs", {});
  const glow = el("filter", { id: `glow-${uid}`, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: 6 }, glow);
  const band = el("clipPath", { id: `band-${uid}` }, defs);
  el("rect", { x: 0, y: 370, width: 1440, height: 30 }, band);

  // Lights sit under the line work.
  const lightG = el("g", {});
  const G = el("g", { stroke: GOLD, "stroke-opacity": 0.62, fill: "none", "stroke-width": 1.2 });

  // ---------- building ----------
  const ground = P("M0 370H1440", G, { "stroke-width": 1.6 });
  const hatchG = el("g", { "clip-path": `url(#band-${uid})`, "stroke-opacity": 0.3 }, G);
  const hatch: SVGPathElement[] = [];
  for (let x = -40; x < 1480; x += 8) hatch.push(P(`M${x} 400L${x + 30} 370`, hatchG));
  const slabY = [g - 10, g - f - 10, g - 2 * f - 10];
  const slabs = slabY.map((y) => P(rect(x0, y, x1 - x0, 10), G));
  const walls = ["M320 370V60", "M332 360V70", "M1280 370V60", "M1268 360V70"].map((d) => P(d, G));
  const parapet = P("M310 60V30H1290V60", G);
  const wx = [0, 1, 3, 4, 5].map((k) => 440 + k * 144);
  const wins: SVGPathElement[] = [];
  const mull: SVGPathElement[] = [];
  const lights: SVGRectElement[] = [];
  const glows: SVGRectElement[] = [];
  const glowG = el("g", { filter: `url(#glow-${uid})` }, lightG);
  for (const yb of [360, 210]) {
    for (const x of wx) {
      wins.push(P(rect(x - 34, yb - 110, 68, 84), G, { "stroke-opacity": 0.5 }));
      mull.push(P(`M${x} ${yb - 110}V${yb - 26}`, G, { "stroke-opacity": 0.35 }));
      const a = { x: x - 33, y: yb - 109, width: 66, height: 82, fill: GOLD, opacity: 0 };
      lights.push(el("rect", a, lightG));
      glows.push(el("rect", a, glowG));
    }
  }
  const sx = 612, sy = 360, s = 0.62, n = 11, tw = 34 * s, rh = 22 * s;
  let sd = `M${sx} ${sy}`;
  for (let i = 0; i < n; i++) sd += `L${sx + i * tw} ${sy - (i + 1) * rh}L${sx + (i + 1) * tw} ${sy - (i + 1) * rh}`;
  const stairs = P(sd, G, { "stroke-width": 1.3 });
  const Ls = n * tw, Hs = n * rh;
  const stringer = P(`M${sx} ${sy + 30 * s}L${sx + Ls} ${sy - Hs + 30 * s}`, G, { "stroke-opacity": 0.45 });
  const rail = P(`M${sx} ${sy - rh - 90 * s}L${sx + Ls} ${sy - Hs - 90 * s}`, G, { "stroke-opacity": 0.5 });
  let bd = "";
  for (let i = 0; i < n; i++) {
    const bx = sx + i * tw + tw / 2, by = sy - (i + 1) * rh;
    bd += `M${bx} ${by}V${by - 90 * s + rh / 2}`;
  }
  const bal = P(bd, G, { "stroke-opacity": 0.45 });
  const markers: SVGPathElement[] = [];
  const mtext: { e: SVGTextElement; full: string }[] = [];
  for (const [lab, y] of [["± 0.00", 370], ["+ 3.20", 210], ["+ 6.40", 60]] as const) {
    markers.push(P(`M190 ${y}H300M202 ${y - 10}l8 10l8 -10z`, G));
    mtext.push({ e: el("text", { x: 224, y: y - 6, fill: GOLD, "fill-opacity": 0.8, "font-size": 11, "letter-spacing": 1.1 }), full: lab });
  }
  const label = el("text", { x: 1280, y: 396, "text-anchor": "end", fill: GOLD, "fill-opacity": 0.8, "font-size": 11, "letter-spacing": 2.6 });
  const labelFull = "SECTION A–A · 1:100";

  // ---------- crew, crane and scaffold ----------
  const OV = el("g", {});
  const crane = el("g", { stroke: IV, "stroke-opacity": 0.55, fill: "none" }, OV);
  let z = "M1350 370";
  for (let y = 370; y > -110; y -= 22) z += `L1372 ${y - 11}L1350 ${y - 22}`;
  const mast = [P("M1350 370V-118M1372 370V-118", crane), P(z, crane, { "stroke-opacity": 0.35 })];
  const jib = P("M880 -118H1430M880 -100H1372M1372 -150L1361 -118M1361 -150L880 -118M1361 -150L1430 -118", crane);
  let jz = "M880 -118";
  for (let x = 880; x < 1372; x += 24) jz += `L${x + 12} -100L${x + 24} -118`;
  const jibz = P(jz, crane, { "stroke-opacity": 0.3 });
  const cab = el("rect", { x: 1346, y: -98, width: 30, height: 20, fill: GOLD, "fill-opacity": 0.25, stroke: GOLD, "stroke-opacity": 0.7 }, crane);
  const trolley = el("rect", { x: -9, y: -118, width: 18, height: 7, fill: GOLD, stroke: "none" }, crane);
  const cable = el("path", { stroke: IV, "stroke-opacity": 0.6 }, crane);
  const sling = el("path", { stroke: IV, "stroke-opacity": 0.5 }, crane);
  const hook = el("path", { d: "M-4 0H4L0 8Z", fill: GOLD, stroke: "none" }, crane);
  const load = el("path", { d: rect(x0, 0, x1 - x0, 10), stroke: GOLD, "stroke-opacity": 0.9, fill: GOLD, "fill-opacity": 0.12 }, OV);

  const scf = el("g", { stroke: IV, "stroke-opacity": 0.4 }, OV);
  let rungs = "", braces = "";
  for (let y = 370; y > 50; y -= 50) rungs += `M1292 ${y}H1328`;
  for (let y = 370; y > 70; y -= 50) braces += `M1292 ${y}L1328 ${y - 50}`;
  const sc = [P("M1292 370V40M1328 370V40", scf), P(rungs, scf), P(braces, scf, { "stroke-opacity": 0.25 })];

  function worker(): SVGGElement & { pose: Pose } {
    const w = el("g", {}, OV) as SVGGElement & { pose: Pose };
    el("path", { d: "M-5 -27A5 5 0 0 1 5 -27Z", fill: GOLD }, w);
    el("circle", { cx: 0, cy: -24, r: 3.6, fill: IV, "fill-opacity": 0.9 }, w);
    el("path", { d: "M0 -20V-9", stroke: IV, "stroke-opacity": 0.9, "stroke-width": 2 }, w);
    const limb = { stroke: IV, "stroke-opacity": 0.9, "stroke-width": 1.7 };
    const armL = el("path", limb, w), armR = el("path", limb, w), legL = el("path", limb, w), legR = el("path", limb, w);
    w.pose = (ph, walk, climb) => {
      const a = Math.sin(ph) * (walk ? 5 : 0);
      legL.setAttribute("d", `M0 -9L${-a} 0`);
      legR.setAttribute("d", `M0 -9L${a} 0`);
      if (climb) {
        const c = Math.sin(ph) * 4;
        armL.setAttribute("d", `M0 -18L-4 ${-26 + c}`);
        armR.setAttribute("d", `M0 -18L4 ${-26 - c}`);
      } else {
        armL.setAttribute("d", `M0 -18L${-a * 0.7 - 2} -12`);
        armR.setAttribute("d", `M0 -18L${a * 0.7 + 2} -12`);
      }
    };
    return w;
  }
  const W1 = worker(), W2 = worker(), W3 = worker(), W4 = worker();
  const sparkG = el("g", {}, OV);
  const sparks = Array.from({ length: 7 }, () => el("path", { stroke: "#F5D38A" }, sparkG));

  const DUR = 12;

  function renderAt(T: number) {
    draw(ground, T / 0.8);
    hatch.forEach((h) => draw(h, (T - 0.4) / 0.6));
    mast.forEach((m) => draw(m, (T - 0.1) / 1));
    draw(jib, (T - 0.6) / 0.9);
    draw(jibz, (T - 0.7) / 0.9);
    cab.setAttribute("opacity", String(clamp((T - 1.2) / 0.4)));
    draw(slabs[0], (T - 1.0) / 0.6);
    walls.forEach((w, i) => draw(w, (T - 1.5 - i * 0.08) / 1.1));
    sc.forEach((x, i) => draw(x, (T - 1.8 - i * 0.25) / 0.8));

    // The crane lowers the first floor (3.0 to 4.6s) and then the roof slab (5.2 to 6.8s).
    const lift = (a: number, yEnd: number) => ({ on: T >= a - 0.6 && T < a + 1.6, y: lerp(-60, yEnd, io((T - a) / 1.6)), placed: T >= a + 1.6 });
    const L1 = lift(3.0, slabY[1]), L2 = lift(5.2, slabY[2]);
    const cur = L1.on ? L1 : L2.on ? L2 : null;
    let tx = 800, cy = -60;
    if (cur) cy = cur.y;
    else if (T < 2.4) {
      tx = lerp(1300, 800, io((T - 1.2) / 1.2));
      cy = lerp(-100, -60, io((T - 1.2) / 1.2));
    } else if (T >= 4.6 && T < 5.2) cy = lerp(slabY[1], -60, clamp((T - 4.6) / 0.6));
    else if (T >= 6.8) {
      cy = lerp(slabY[2], -100, clamp((T - 6.8) / 0.6));
      tx = lerp(800, 1180, io((T - 7.3) / 1));
    }
    trolley.setAttribute("x", String(tx - 9));
    cable.setAttribute("d", `M${tx} -111V${cy - 46}`);
    hook.setAttribute("transform", `translate(${tx} ${cy - 46})`);
    if (cur) {
      load.setAttribute("d", rect(x0, cur.y, x1 - x0, 10));
      load.setAttribute("opacity", "1");
      sling.setAttribute("d", `M${tx} ${cy - 38}L${x0 + 12} ${cy}M${tx} ${cy - 38}L${x1 - 12} ${cy}`);
      sling.setAttribute("opacity", "1");
    } else {
      load.setAttribute("opacity", "0");
      sling.setAttribute("opacity", "0");
    }
    draw(slabs[1], L1.placed ? 1 : 0);
    draw(slabs[2], L2.placed ? 1 : 0);
    draw(parapet, (T - 6.9) / 0.5);

    // Windows are fitted one by one, with sparks at the one being fixed.
    wins.forEach((w, i) => {
      const v = (T - 7.2 - i * 0.16) / 0.25;
      draw(w, v);
      draw(mull[i], v);
    });
    draw(stairs, (T - 8.0) / 0.9);
    draw(stringer, (T - 8.4) / 0.4);
    draw(rail, (T - 8.5) / 0.4);
    draw(bal, (T - 8.6) / 0.5);
    const wi = Math.floor((T - 7.2) / 0.16);
    sparks.forEach((sp, k) => {
      if (T > 7.2 && T < 8.9 && wi >= 0 && wi < wins.length) {
        const yb = wi < 5 ? 360 : 210, x = wx[wi % 5] - 34;
        const ang = (k / 7) * Math.PI * 1.2 + Math.PI * 0.9 + ((T * 37) % 1) * 0.4;
        const r = 6 + ((T * 53 + k * 7) % 1) * 10;
        sp.setAttribute("d", `M${x} ${yb - 60}l${Math.cos(ang) * r} ${Math.sin(ang) * r}`);
        sp.setAttribute("opacity", "0.9");
      } else sp.setAttribute("opacity", "0");
    });

    // The crane swings away and the scaffold comes down.
    crane.setAttribute("opacity", String(1 - clamp((T - 9.4) / 0.8)));
    crane.setAttribute("transform", `translate(${io((T - 9.4) / 1.2) * 160} 0)`);
    scf.setAttribute("opacity", String(1 - clamp((T - 9.6) / 0.6)));

    // Crew.
    const ph = T * 7;
    const w1x = T < 3.2 ? lerp(-30, 250, clamp(T / 3.2)) : lerp(250, 560, clamp((T - 6.2) / 2.4));
    W1.setAttribute("transform", `translate(${w1x} 370)`);
    W1.pose(ph, T < 3.2 || (T > 6.2 && T < 8.6), false);
    W3.setAttribute("transform", `translate(1310 ${T < 5 ? lerp(370, 210, clamp((T - 2.6) / 2.4)) : 210})`);
    W3.pose(ph * 1.3, false, T > 2.6 && T < 5);
    W3.setAttribute("opacity", String((T > 2.4 ? 1 : 0) * (1 - clamp((T - 9.6) / 0.6))));
    W2.setAttribute("transform", `translate(${520 + Math.sin((T - 4.8) * 0.9) * 130} ${slabY[1]})`);
    W2.pose(ph, true, false);
    W2.setAttribute("opacity", String(clamp((T - 4.8) / 0.4)));
    W4.setAttribute("transform", `translate(${860 + Math.sin((T - 7) * 0.8) * 160} ${slabY[2]})`);
    W4.pose(ph, true, false);
    W4.setAttribute("opacity", String(clamp((T - 7) / 0.4)));

    // Levels, label, then the lights come on.
    markers.forEach((m, i) => draw(m, (T - 9.6 - i * 0.15) / 0.4));
    mtext.forEach((m, i) => typeText(m.e, m.full, (T - 9.9 - i * 0.15) / 0.4));
    typeText(label, labelFull, (T - 10) / 0.8);
    const lv = (T - 10.2) / 1.4;
    lights.forEach((l, i) => {
      const k = clamp(lv * 1.6 - i * 0.06);
      l.setAttribute("opacity", String(0.14 * k));
      glows[i].setAttribute("opacity", String(0.22 * k));
    });
  }

  renderAt(0);
  return { renderAt, duration: DUR };
}
