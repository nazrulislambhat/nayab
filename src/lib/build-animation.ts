/**
 * Footer animation in three acts that follow the tagline:
 *   Design: a drafting pencil sketches the house in faint lines.
 *   Construction: a crew and a tower crane build it over the sketch.
 *   Interiors: each room is furnished in line work, then the lamps and windows light up.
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

  // ---------- act captions (echo the tagline) ----------
  const capText = el("text", { x: 320, y: -46, fill: GOLD, "font-size": 12, "letter-spacing": 3.4 });
  const caps = ["DESIGN", "CONSTRUCTION", "INTERIORS"].map((t, i) => {
    if (i > 0) {
      const sep = el("tspan", { "fill-opacity": 0.35 }, capText);
      sep.textContent = "   |   ";
    }
    const ts = el("tspan", {}, capText);
    ts.textContent = t;
    return ts;
  });

  // ---------- act 1: the sketch ----------
  const SK = el("g", { stroke: IV, "stroke-opacity": 0.32, fill: "none", "stroke-width": 1 });
  svg.insertBefore(SK, G);
  const sketch = [
    P("M320 370V60H1280V370", SK),
    P("M310 60V30H1290V60", SK),
    P("M320 210H1280", SK),
    P("M612 360L844 210", SK),
    P("M320 6H1280M320 0V12M1280 0V12", SK, { "stroke-opacity": 0.5 }),
  ];
  const skText = el("text", { x: 800, y: -2, "text-anchor": "middle", fill: IV, "fill-opacity": 0.5, "font-size": 10, "letter-spacing": 1.6 });

  // ---------- act 3: furniture ----------
  const FG = el("g", { stroke: GOLD, "stroke-opacity": 0.7, fill: "none", "stroke-width": 1.2, "stroke-linejoin": "round" });
  const furniture: { e: SVGPathElement; a: number; d: number }[] = [
    ["M360 360V326H376V360M504 360V326H520V360M376 340H504M376 340V312H504V340M376 360H504M418 340V314M462 340V314", 8.9, 0.6], // sofa
    ["M538 338H596M544 338V360M590 338V360M562 338V328Q567 321 572 328V338", 9.15, 0.45], // coffee table and vase
    ["M1050 220V276M1034 290L1042 276H1058L1066 290Z", 9.3, 0.5], // pendant lamp
    ["M990 330H1110M1000 330V360M1100 330V360M960 360V318M960 336H984V360M1140 360V318M1140 336H1116V360", 9.45, 0.55], // dining
    ["M1226 360L1230 342H1246L1250 360ZM1238 342C1230 330 1226 322 1220 312M1238 342C1241 328 1247 320 1256 314M1238 342C1236 330 1238 318 1241 304", 9.7, 0.45], // plant
    ["M370 210V158H386V210M386 192H566Q574 192 574 200V210M386 192V182H562Q572 182 572 192M394 182Q400 170 424 172Q434 176 432 182", 9.6, 0.6], // bed
    ["M584 210V186H612V210M584 198H612M598 186V176M589 176L594 164H602L607 176Z", 9.85, 0.45], // bedside lamp
    ["M690 110H780V170H690ZM698 118H772V162H698ZM704 156L726 136L742 150L760 128L766 156", 9.9, 0.45], // framed art
    ["M858 210V176H870V196H918V176H930V210M870 196V170Q894 162 918 170V196", 10.05, 0.45], // armchair
    ["M1120 92Q1126 110 1120 128Q1114 146 1120 164Q1126 180 1120 190M1132 92Q1138 110 1132 128Q1126 146 1132 164Q1138 180 1132 190M1188 92Q1182 110 1188 128Q1194 146 1188 164Q1182 180 1188 190M1110 90H1206", 10.15, 0.55], // curtains
    ["M1236 210V132M1220 132L1228 114H1244L1252 132ZM1226 210H1246", 10.3, 0.45], // floor lamp
  ].map(([d, a, dur]) => ({ e: P(d as string, FG), a: a as number, d: dur as number }));
  const lampGlowG = el("g", { filter: `url(#glow-${uid})` }, lightG);
  const lamps = [[1050, 292, 26], [598, 178, 16], [1236, 134, 20]].map(([cx, cy, r]) => el("circle", { cx, cy, r, fill: GOLD, opacity: 0 }, lampGlowG));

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
  const tsq = el("g", {}, OV);
  el("path", { d: "M0 0H1440", stroke: IV, "stroke-opacity": 0.16, "stroke-dasharray": "6 6" }, tsq);
  el("rect", { x: -4, y: -9, width: 46, height: 18, fill: IV, "fill-opacity": 0.12, stroke: IV, "stroke-opacity": 0.3 }, tsq);
  const pen = el("g", {}, OV);
  el("circle", { r: 12, fill: GOLD, opacity: 0.45, filter: `url(#glow-${uid})` }, pen);
  const penBody = el("g", { transform: "rotate(-32)" }, pen);
  el("path", { d: "M0 0L6 -16H-6Z", fill: GOLD }, penBody);
  el("path", { d: "M-6 -16H6V-78H-6Z", fill: IV, "fill-opacity": 0.92 }, penBody);
  el("path", { d: "M-6 -66H6V-72H-6Z", fill: GOLD }, penBody);
  const penSteps: { e: SVGPathElement; a: number; d: number }[] = [];
  // The design act is drawn at an unhurried pace: ground, outline, roof, floor line, stair and dimension.
  const sketchDur = [1.0, 0.55, 0.65, 0.5, 0.5];
  let pt = 0.3;
  for (const [e, d] of [[ground, 0.8], ...sketch.map((x, i) => [x, sketchDur[i]] as const)] as const) {
    penSteps.push({ e, a: pt, d });
    pt += d + 0.15;
  }
  /** Construction and interiors start this much later than in the original 13-second cut. */
  const SHIFT = 2.7;
  const point = (e: SVGPathElement, v: number) => e.getPointAtLength((lengths.get(e) ?? 0) * clamp(v));

  const W1 = worker(), W2 = worker(), W3 = worker();
  const sparkG = el("g", {}, OV);
  const sparks = Array.from({ length: 7 }, () => el("path", { stroke: "#F5D38A" }, sparkG));

  const DUR = 13.2 + SHIFT;

  function renderAt(T: number) {
    // Captions: the current act is bright; at the end all three are.
    const act = T < 2.6 + SHIFT ? 0 : T < 8.8 + SHIFT ? 1 : T < 11.2 + SHIFT ? 2 : 3;
    caps.forEach((c, i) => c.setAttribute("fill-opacity", String(act === 3 ? 0.85 : i === act ? 1 : 0.22)));
    capText.setAttribute("opacity", String(clamp(T / 0.5)));

    // ---- Act 1: design ----
    for (const x of penSteps) draw(x.e, (T - x.a) / x.d);
    typeText(skText, "9 600", (T - 4.3) / 0.5);
    const skFade = (T < 4 + SHIFT ? 1 : lerp(1, 0.35, clamp((T - 4 - SHIFT) / 2))) * (1 - clamp((T - 9.5 - SHIFT) / 1));
    SK.setAttribute("opacity", String(skFade));
    skText.setAttribute("opacity", String(skFade));
    const first = penSteps[0], last = penSteps[penSteps.length - 1];
    let pos: { x: number; y: number } | null = null;
    if (T < first.a) {
      const p1 = point(first.e, 0), v = io(T / first.a);
      pos = { x: lerp(-60, p1.x, v), y: lerp(200, p1.y, v) };
    }
    for (let i = 0; !pos && i < penSteps.length; i++) {
      const x = penSteps[i], nx = penSteps[i + 1];
      if (T >= x.a && T <= x.a + x.d) pos = point(x.e, (T - x.a) / x.d);
      else if (nx && T > x.a + x.d && T < nx.a) {
        const p0 = point(x.e, 1), p1 = point(nx.e, 0), v = io((T - x.a - x.d) / (nx.a - x.a - x.d));
        pos = { x: lerp(p0.x, p1.x, v), y: lerp(p0.y, p1.y, v) };
      }
    }
    if (!pos) {
      const p0 = point(last.e, 1), v = io((T - last.a - last.d) / 0.8);
      pos = { x: lerp(p0.x, 1500, v), y: lerp(p0.y, -120, v) };
    }
    const penOut = clamp((T - last.a - last.d) / 0.8);
    pen.setAttribute("transform", `translate(${pos.x} ${pos.y})`);
    pen.setAttribute("opacity", String(1 - penOut));
    tsq.setAttribute("transform", `translate(0 ${pos.y})`);
    tsq.setAttribute("opacity", String(1 - penOut));

    // ---- Act 2: construction (t is time since the design act's extra length) ----
    const t = T - SHIFT;
    hatch.forEach((h) => draw(h, (t - 2.5) / 0.5));
    mast.forEach((m) => draw(m, (t - 2.5) / 0.8));
    draw(jib, (t - 2.9) / 0.7);
    draw(jibz, (t - 3.0) / 0.7);
    cab.setAttribute("opacity", String(clamp((t - 3.4) / 0.3)));
    draw(slabs[0], (t - 3.0) / 0.5);
    walls.forEach((w, i) => draw(w, (t - 3.4 - i * 0.06) / 0.9));
    sc.forEach((x, i) => draw(x, (t - 3.5 - i * 0.2) / 0.6));
    const lift = (a: number, yEnd: number) => ({ on: t >= a - 0.5 && t < a + 1.2, y: lerp(-60, yEnd, io((t - a) / 1.2)), placed: t >= a + 1.2 });
    const L1 = lift(4.6, slabY[1]), L2 = lift(6.2, slabY[2]);
    const cur = L1.on ? L1 : L2.on ? L2 : null;
    let tx = 800, cy = -60;
    if (cur) cy = cur.y;
    else if (t < 4.1) {
      tx = lerp(1300, 800, io((t - 3.3) / 0.8));
      cy = lerp(-100, -60, io((t - 3.3) / 0.8));
    } else if (t >= 5.8 && t < 6.2) cy = lerp(slabY[1], -60, clamp((t - 5.8) / 0.4));
    else if (t >= 7.4) {
      cy = lerp(slabY[2], -100, clamp((t - 7.4) / 0.4));
      tx = lerp(800, 1180, io((t - 7.7) / 0.8));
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
    draw(parapet, (t - 7.4) / 0.4);
    wins.forEach((w, i) => {
      const v = (t - 7.5 - i * 0.1) / 0.2;
      draw(w, v);
      draw(mull[i], v);
    });
    draw(stairs, (t - 8.0) / 0.7);
    draw(stringer, (t - 8.3) / 0.3);
    draw(rail, (t - 8.35) / 0.3);
    draw(bal, (t - 8.4) / 0.4);
    const wi = Math.floor((t - 7.5) / 0.1);
    sparks.forEach((sp, k) => {
      if (t > 7.5 && t < 8.5 && wi >= 0 && wi < wins.length) {
        const yb = wi < 5 ? 360 : 210, x = wx[wi % 5] - 34;
        const ang = (k / 7) * Math.PI * 1.2 + Math.PI * 0.9 + ((t * 37) % 1) * 0.4;
        const r = 6 + ((t * 53 + k * 7) % 1) * 10;
        sp.setAttribute("d", `M${x} ${yb - 60}l${Math.cos(ang) * r} ${Math.sin(ang) * r}`);
        sp.setAttribute("opacity", "0.9");
      } else sp.setAttribute("opacity", "0");
    });
    crane.setAttribute("opacity", String(clamp((t - 2.45) / 0.25) * (1 - clamp((t - 8.5) / 0.7))));
    crane.setAttribute("transform", `translate(${io((t - 8.5) / 1) * 160} 0)`);
    scf.setAttribute("opacity", String(1 - clamp((t - 8.6) / 0.5)));
    const ph = t * 7, crewOut = 1 - clamp((t - 9.0) / 0.6);
    const w1x = t < 5 ? lerp(-30, 250, clamp((t - 2.6) / 2.4)) : lerp(250, 700, clamp((t - 6.6) / 2));
    W1.setAttribute("transform", `translate(${w1x} 370)`);
    W1.pose(ph, (t > 2.6 && t < 5) || (t > 6.6 && t < 8.6), false);
    W1.setAttribute("opacity", String((t > 2.6 ? 1 : 0) * crewOut));
    W3.setAttribute("transform", `translate(1310 ${t < 6 ? lerp(370, 210, clamp((t - 4) / 2)) : 210})`);
    W3.pose(ph * 1.3, false, t > 4 && t < 6);
    W3.setAttribute("opacity", String((t > 3.9 ? 1 : 0) * crewOut));
    W2.setAttribute("transform", `translate(${520 + Math.sin((t - 6) * 0.9) * 130} ${slabY[1]})`);
    W2.pose(ph, true, false);
    W2.setAttribute("opacity", String(clamp((t - 6) / 0.4) * crewOut));

    // ---- Act 3: interiors ----
    furniture.forEach((x) => draw(x.e, (t - x.a) / x.d));
    markers.forEach((m, i) => draw(m, (t - 10.6 - i * 0.12) / 0.35));
    mtext.forEach((m, i) => typeText(m.e, m.full, (t - 10.8 - i * 0.12) / 0.35));
    typeText(label, labelFull, (t - 10.9) / 0.7);
    const lv = (t - 11.2) / 1.4;
    lights.forEach((l, i) => {
      const k = clamp(lv * 1.6 - i * 0.06);
      l.setAttribute("opacity", String(0.14 * k));
      glows[i].setAttribute("opacity", String(0.22 * k));
    });
    lamps.forEach((l, i) => l.setAttribute("opacity", String(0.55 * clamp((t - 11.1 - i * 0.15) / 0.8))));
  }

  renderAt(0);
  return { renderAt, duration: DUR };
}
