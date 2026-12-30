"use client";

import { LIT, LUME, LUME2, SLATE, calm, el, loop, useFigure } from "./svg";

function dial(svg: SVGSVGElement, narrow: boolean) {
  const g = narrow
    ? { W: 400, H: 236, cx: 200, cy: 218, R: 158, tick: 0.55, big: 15, small: 11, off: 24, every: 5 }
    : { W: 1440, H: 800, cx: 720, cy: 752, R: 540, tick: 1, big: 26, small: 17, off: 46, every: 1 };
  svg.setAttribute("viewBox", `0 0 ${g.W} ${g.H}`);
  const at = (a: number, r: number) => [g.cx + Math.cos((a * Math.PI) / 180) * r, g.cy - Math.sin((a * Math.PI) / 180) * r];
  for (let k = 1; k <= 4; k++) {
    const r = (g.R * k) / 4, [x1, y1] = at(15, r), [x2, y2] = at(165, r), [tx, ty] = at(narrow ? 7 : 11.4, r);
    el(svg, "path", { d: `M${x1} ${y1} A${r} ${r} 0 0 0 ${x2} ${y2}`, fill: "none", stroke: k === 4 ? LUME : "#5b666c", "stroke-width": k === 4 ? 1.6 : 1 });
    el(svg, "text", { x: tx, y: ty + 4, "text-anchor": "middle", "font-size": g.small, fill: LUME2 }, k * 10 + (k === 4 ? " cm" : ""));
  }
  for (let a = 15; a <= 165; a += g.every) {
    const major = a % 15 === 0, [x1, y1] = at(a, g.R), [x2, y2] = at(a, g.R + (major ? 20 : a % 5 ? 7 : 13) * g.tick);
    el(svg, "line", { x1, y1, x2, y2, stroke: LUME, "stroke-width": major ? 2.6 * g.tick : 1 });
  }
  for (let a = 15; a <= 165; a += 30) {
    const [x, y] = at(a, g.R + g.off);
    el(svg, "text", { x, y: y + g.big * 0.3, "text-anchor": "middle", "font-size": g.big, fill: LUME }, a);
  }
  // Three stand-in objects, so the dial has something to find.
  const things = [[38, 56, 0.74], [98, 107, 0.42], [131, 139, 0.86]], echoes: [number, SVGCircleElement][] = [];
  for (let a = 15; a <= 165; a++) {
    const o = things.find(([lo, hi]) => a >= lo && a <= hi);
    if (!o) continue;
    const [cx, cy] = at(a, g.R * (o[2] + Math.sin(a * 0.42) * 0.004));
    echoes.push([a, el(svg, "circle", { cx, cy, r: narrow ? 2 : 4, fill: LIT })]);
  }
  const hand = el(svg, "g"), k = narrow ? 0.45 : 1;
  el(hand, "path", { d: `M0 ${-5 * k} L${g.R - 14 * k} -.9 L${g.R - 14 * k} .9 L0 ${5 * k} L${-54 * k} ${6.5 * k} L${-54 * k} ${-6.5 * k} Z`, fill: LIT });
  el(svg, "circle", { cx: g.cx, cy: g.cy, r: 15 * k, fill: "#dfe4e5" });
  el(svg, "circle", { cx: g.cx, cy: g.cy, r: 5 * k, fill: SLATE });
  const set = (a: number, dir: number) => {
    hand.setAttribute("transform", `translate(${g.cx} ${g.cy}) rotate(${-a})`);
    echoes.forEach(([b, c]) => {
      let lag = (a - b) * dir;
      if (lag < 0) lag = dir > 0 ? a + b - 30 : 330 - a - b;
      c.setAttribute("opacity", Math.max(0.22, 1 - lag / 170).toFixed(2));
    });
  };
  set(72, 1);
  const stop = calm()
    ? undefined
    : loop(svg, (t) => {
        const p = (t % 10400) / 5200;
        set(p < 1 ? 15 + 150 * p : 165 - 150 * (p - 1), p < 1 ? 1 : -1);
      });
  return () => {
    stop?.();
    svg.replaceChildren();
  };
}

export default function RadarDial() {
  const ref = useFigure<SVGSVGElement>(dial, 860);
  return <svg ref={ref} className="dial" viewBox="0 0 1440 800" role="img" aria-label="A radar dial sweeping from 15 to 165 degrees" />;
}
