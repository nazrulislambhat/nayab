/**
 * Footer animation: "the N house", a building shaped like the N in the logo, in three acts.
 *   Design: a drafting pencil draws the house and its dimensions.
 *   Construction: the tower's floors and windows go in from the ground up, then the staircase is laid step by step.
 *   Interiors: the living room and top room fill with warm light, the furniture is drawn and the lamps switch on.
 * Each part's label (a callout on wide screens, a legend row on phones) lights up as it is built.
 * Everything is driven by one time value, so any frame can be rendered with renderAt(t).
 */

const NS = "http://www.w3.org/2000/svg";
const GOLD = "#D8B46A";
const IV = "#F1EADF";

export type NHouseMode = "wide" | "compact";
export const N_HOUSE_VIEWBOX: Record<NHouseMode, string> = { wide: "0 -40 1440 560", compact: "436 -40 540 520" };

type Attrs = Record<string, string | number>;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const io = (v: number) => {
  const c = clamp(v);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const lerp = (a: number, b: number, v: number) => a + (b - a) * v;

export function mountNHouse(svg: SVGSVGElement, uid: string, mode: NHouseMode, rows: HTMLElement[] = []) {
  svg.replaceChildren();
  const lengths = new WeakMap<SVGGeometryElement, number>();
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
  const draw = (e: SVGPathElement, v: number) => {
    e.style.strokeDashoffset = String((lengths.get(e) ?? 0) * (1 - clamp(v)));
  };
  const op = (e: Element, v: number) => e.setAttribute("opacity", String(clamp(v)));
  const point = (e: SVGPathElement, v: number) => e.getPointAtLength((lengths.get(e) ?? 0) * clamp(v));
  const wide = mode === "wide";

  const defs = el("defs", {});
  const glowF = el("filter", { id: `nh-glow-${uid}`, x: "-80%", y: "-80%", width: "260%", height: "260%" }, defs);
  el("feGaussianBlur", { stdDeviation: 8 }, glowF);
  const room = el("linearGradient", { id: `nh-room-${uid}`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el("stop", { offset: 0, "stop-color": "#72572D" }, room);
  el("stop", { offset: 1, "stop-color": "#4B3D29" }, room);
  const tri = el("linearGradient", { id: `nh-tri-${uid}`, x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
  el("stop", { offset: 0, "stop-color": "#7A5C2D" }, tri);
  el("stop", { offset: 1, "stop-color": "#52422A" }, tri);
  const hband = el("clipPath", { id: `nh-hband-${uid}` }, defs);
  el("rect", { x: 0, y: 470, width: 1440, height: 16 }, hband);
  const glowUrl = `url(#nh-glow-${uid})`;

  // ---------- scenery (wide screens only) ----------
  const sceneRects: SVGPathElement[] = [];
  const palms: SVGGElement[] = [];
  if (wide) {
    const scen = el("g", { stroke: IV, "stroke-opacity": 0.45, fill: "none", "stroke-dasharray": "4 4" });
    for (const [x, y, w] of [[170, 380, 75], [250, 330, 75], [330, 358, 75], [1215, 358, 75], [1295, 320, 75]])
      sceneRects.push(el("path", { d: `M${x} 470V${y}H${x + w}V470` }, scen));
    for (const [x, h] of [[95, 120], [430, 110], [1110, 60], [1400, 100]]) {
      const g = el("g", { stroke: IV, "stroke-opacity": 0.7, fill: "none", "stroke-width": 1.2 });
      el("path", { d: `M${x} 470V${470 - h}` }, g);
      for (const a of [-70, -45, -20, 20, 45, 70]) {
        const r = h * 0.45, t = (a * Math.PI) / 180;
        el("path", { d: `M${x} ${470 - h}Q${x + Math.sin(t) * r * 0.6} ${470 - h - r * 0.5} ${x + Math.sin(t) * r} ${470 - h + Math.abs(Math.sin(t)) * r * 0.3}` }, g);
      }
      palms.push(g);
    }
  }

  // ---------- ground ----------
  const ground = P("M0 470H1440", svg, { stroke: GOLD, "stroke-width": 1.6 });
  const hatchG = el("g", { "clip-path": `url(#nh-hband-${uid})`, stroke: GOLD, "stroke-opacity": 0.45 });
  let hd = "";
  for (let x = -20; x < 1460; x += 8) hd += `M${x} 486L${x + 16} 470`;
  const hatch = P(hd, hatchG);

  // ---------- fills (under the line work) ----------
  const fills = el("g", {});
  const towerFill = el("rect", { x: 495, y: 20, width: 113, height: 450, fill: "#23325C", opacity: 0 }, fills);
  const bandFill = el("path", { d: "M608 20H655L945 310V470L608 133Z", fill: "#3B3120", opacity: 0 }, fills);
  const roomFill = el("path", { d: "M608 133L945 470H608Z", fill: `url(#nh-room-${uid})`, opacity: 0 }, fills);
  const triFill = el("path", { d: "M787 20H945V178Z", fill: `url(#nh-tri-${uid})`, opacity: 0 }, fills);
  const artFill = el("rect", { x: 658, y: 367, width: 60, height: 43, fill: "#1F2A4D", opacity: 0 }, fills); // navy window above the sofa
  const glowG = el("g", { filter: glowUrl }, fills);
  const glows = [[636, 283, 22], [783, 393, 18], [908, 56, 14]].map(([cx, cy, r]) => el("circle", { cx, cy, r, fill: "#F5D38A", opacity: 0 }, glowG));

  // ---------- line work ----------
  const O = el("g", { stroke: GOLD, fill: "none", "stroke-width": 1.6 });
  const towerO = P("M495 470V20H608V470", O);
  const bandO = P("M608 20H655L945 310V470", O);
  const innerO = P("M608 133L945 470", O);
  const triO = P("M787 20H945V178Z", O);
  const floors = [110, 200, 290, 380].map((y) => P(`M495 ${y}H608`, O, { "stroke-opacity": 0.75 }));
  const wins: SVGPathElement[] = [];
  const slashes: SVGPathElement[] = [];
  for (const fy of [20, 110, 200, 290]) {
    for (const [x, left] of [[510, true], [557, false]] as const) {
      wins.push(P(`M${x} ${fy + 20}h37v50h-37Z`, O, { "stroke-opacity": 0.85 }));
      slashes.push(P(left ? `M${x} ${fy + 70}L${x + 37} ${fy + 20}` : `M${x} ${fy + 20}L${x + 37} ${fy + 70}`, O, { "stroke-opacity": 0.6, "stroke-width": 1.1 }));
    }
  }
  const door = P("M533 470V402H570V470M533 445A30 30 0 0 1 560 470", O, { "stroke-opacity": 0.85 });
  const n = 14, st = (935 - 618) / n;
  const steps = Array.from({ length: n }, (_, i) => P(`M${(618 + i * st).toFixed(1)} ${(150 + i * st).toFixed(1)}h${st.toFixed(1)}v${st.toFixed(1)}`, O, { "stroke-width": 1.3 }));
  const rail = P("M628 92L935 399", O, { "stroke-opacity": 0.8, "stroke-width": 1.1 });
  let bd = "";
  for (let i = 0; i < n; i++) {
    const x = 618 + i * st + st * 0.5, y = 150 + i * st;
    bd += `M${x.toFixed(1)} ${y.toFixed(1)}V${(y - 58 + st * 0.5).toFixed(1)}`;
  }
  const bal = P(bd, O, { "stroke-opacity": 0.55, "stroke-width": 1 });
  const triWall = P("M865 20V98", O, { "stroke-opacity": 0.7 });
  const triLamp = P("M908 20V44M899 53A9 9 0 0 1 917 53Z", O, { fill: "#F5D38A", "fill-opacity": 0 });
  const furniture = [
    P("M636 165V268M625 279A11 11 0 0 1 647 279Z", O, { fill: "#F5D38A", "fill-opacity": 0 }), // pendant lamp
    P("M658 367H718V410H658ZM664 402L680 384L690 394L703 378L712 402", O), // framed art
    P("M629 468V446H642V468ZM755 468V446H767V468ZM642 450V437H755V450M698 437V450M642 468V450H755V468", O), // sofa
    P("M783 468V397M775 397L779 385H787L791 397Z", O, { fill: "#F5D38A", "fill-opacity": 0 }), // floor lamp
    P("M813 470V455H846V470M829 455C824 444 820 438 814 432M829 455C831 444 836 438 843 434M829 455C828 445 829 437 831 428", O, { fill: "#1B2441", "fill-opacity": 0 }), // plant in a navy pot
  ];

  // ---------- dimensions ----------
  const D = el("g", { stroke: IV, "stroke-opacity": 0.55, fill: "none" });
  let ld = "M470 20V470";
  for (const y of [20, 110, 200, 290, 380, 470]) ld += `M464 ${y + 6}L476 ${y - 6}`;
  const dimL = P(ld, D);
  const dimT = P("M495 -2H945M489 4L501 -8M939 4L951 -8M495 4V-10M945 4V-10", D);
  const dimTexts = [65, 155, 245, 335, 425].map((y) => {
    const t = el("text", { x: 458, y, fill: IV, "fill-opacity": 0.55, "font-size": 10, "letter-spacing": 1.2, "text-anchor": "middle", transform: `rotate(-90 458 ${y})`, opacity: 0 });
    t.textContent = "3 200";
    return t;
  });
  const topText = el("text", { x: 720, y: -12, fill: IV, "fill-opacity": 0.65, "font-size": 11, "letter-spacing": 3, "text-anchor": "middle", opacity: 0 });
  topText.textContent = "14 400";

  // ---------- callouts (wide) ----------
  const callouts: { line: SVGPathElement; dot: SVGCircleElement; text: SVGTextElement }[] = [];
  if (wide) {
    const C = el("g", {});
    for (const [txt, tx, ty, anchor, a, b, dot] of [
      ["DESIGN", 340, 185, "end", 375, 551, 551],
      ["CONSTRUCTION", 1022, 256, "start", 838, 1010, 838],
      ["INTERIORS", 1048, 402, "start", 767, 1037, 767],
    ] as const) {
      const g = el("g", {}, C);
      const line = P(`M${a} ${ty - 4}H${b}`, g, { stroke: IV, "stroke-opacity": 0.7, "stroke-width": 1 });
      const d = el("circle", { cx: dot, cy: ty - 4, r: 3.5, fill: IV, opacity: 0 }, g);
      const text = el("text", { x: tx, y: ty, fill: IV, "font-size": 15, "letter-spacing": 5.5, "text-anchor": anchor, opacity: 0 }, g);
      text.textContent = txt;
      callouts.push({ line, dot: d, text });
    }
  }
  function label(i: number, v: number, active: boolean) {
    if (wide) {
      const c = callouts[i];
      draw(c.line, v);
      op(c.dot, (v - 0.6) / 0.3);
      op(c.text, (v - 0.4) / 0.6);
      c.text.setAttribute("fill", active ? "#E9C980" : IV);
    } else if (rows[i]) {
      rows[i].style.opacity = String(0.25 + 0.75 * clamp(v));
      rows[i].dataset.active = active ? "true" : "false";
    }
  }

  // ---------- pencil ----------
  const pen = el("g", { opacity: 0 });
  el("circle", { r: 12, fill: "#CA9F56", opacity: 0.45, filter: glowUrl }, pen);
  const pb = el("g", { transform: "rotate(-32)" }, pen);
  el("path", { d: "M0 0L6 -16H-6Z", fill: "#CA9F56" }, pb);
  el("path", { d: "M-6 -16H6V-78H-6Z", fill: IV, "fill-opacity": 0.92 }, pb);
  el("path", { d: "M-6 -66H6V-72H-6Z", fill: "#CA9F56" }, pb);

  // ---------- timeline ----------
  const penSteps: { e: SVGPathElement; a: number; d: number }[] = [];
  let pt = 0.3;
  for (const [e, d] of [[ground, 0.8], [towerO, 0.9], [bandO, 0.9], [innerO, 0.6], [triO, 0.6], [dimT, 0.5], [dimL, 0.6]] as const) {
    penSteps.push({ e, a: pt, d });
    pt += d + 0.15;
  }
  const penEnd = pt - 0.15;
  const C0 = penEnd + 0.6; // construction starts
  const I0 = C0 + 5.8; // interiors start
  const duration = I0 + 5.2;

  function renderAt(T: number) {
    // Act 1: design
    for (const s of penSteps) draw(s.e, (T - s.a) / s.d);
    draw(hatch, (T - 1) / 0.6);
    dimTexts.forEach((t) => op(t, (T - penEnd + 0.6) / 0.5));
    op(topText, (T - penEnd + 1.2) / 0.5);
    sceneRects.forEach((r, i) => op(r, ((T - 3) / 2 - i * 0.1) / 0.4));
    palms.forEach((p, i) => op(p, ((T - 3) / 2 - 0.2 - i * 0.1) / 0.4));
    const first = penSteps[0], last = penSteps[penSteps.length - 1];
    let pos: { x: number; y: number } | null = null;
    if (T < first.a) {
      const p1 = point(first.e, 0);
      pos = { x: lerp(-40, p1.x, io(T / first.a)), y: lerp(300, p1.y, io(T / first.a)) };
    }
    for (let i = 0; !pos && i < penSteps.length; i++) {
      const s = penSteps[i], nx = penSteps[i + 1];
      if (T >= s.a && T <= s.a + s.d) pos = point(s.e, (T - s.a) / s.d);
      else if (nx && T > s.a + s.d && T < nx.a) {
        const p0 = point(s.e, 1), p1 = point(nx.e, 0), v = io((T - s.a - s.d) / (nx.a - s.a - s.d));
        pos = { x: lerp(p0.x, p1.x, v), y: lerp(p0.y, p1.y, v) };
      }
    }
    if (!pos) {
      const p0 = point(last.e, 1), v = io((T - penEnd) / 0.8);
      pos = { x: lerp(p0.x, 1500, v), y: lerp(p0.y, -80, v) };
    }
    pen.setAttribute("transform", `translate(${pos.x} ${pos.y})`);
    op(pen, 1 - clamp((T - penEnd) / 0.8));
    label(0, (T - 2) / 1.5, T < C0);

    // Act 2: construction
    const c = T - C0;
    op(towerFill, c / 1);
    draw(floors[3], (c - 0.2) / 0.4);
    draw(door, (c - 0.1) / 0.5);
    [3, 2, 1, 0].forEach((f, k) => {
      const v = (c - 0.4 - k * 0.5) / 0.4;
      if (f < 3) draw(floors[f], v);
      for (const j of [0, 1]) {
        draw(wins[f * 2 + j], v);
        draw(slashes[f * 2 + j], (v - 0.5) / 0.5);
      }
    });
    op(bandFill, (c - 2.2) / 0.6);
    steps.forEach((s, i) => draw(s, (c - 2.6 - (n - 1 - i) * 0.12) / 0.25));
    draw(rail, (c - 4.4) / 0.5);
    draw(bal, (c - 4.6) / 0.6);
    label(1, (c - 0.2) / 1.2, c > 0 && c < 5.6);

    // Act 3: interiors
    const i = T - I0;
    op(roomFill, i / 1);
    op(triFill, (i - 0.3) / 0.8);
    draw(triWall, (i - 0.6) / 0.4);
    draw(triLamp, (i - 0.7) / 0.5);
    furniture.forEach((f, k) => draw(f, (i - 0.6 - k * 0.45) / 0.6));
    furniture[4].setAttribute("fill-opacity", String(clamp((i - 2.8) / 0.5)));
    op(artFill, (i - 1.2) / 0.5);
    const lamps = clamp((i - 3.4) / 1);
    for (const f of [furniture[0], furniture[3], triLamp]) f.setAttribute("fill-opacity", String(0.9 * lamps));
    glows.forEach((g, k) => op(g, 0.3 * clamp(lamps * 1.4 - k * 0.12)));
    label(2, (i - 0.2) / 1.2, i > 0 && i < 4.6);
    if (i > 4.6) for (const k of [0, 1, 2]) label(k, 1, false);
  }

  renderAt(0);
  return { renderAt, duration };
}
