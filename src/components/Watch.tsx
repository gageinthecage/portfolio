"use client";

import Image from "next/image";
import { BLUE, INK, calm, el, loop, useFigure } from "./figures/svg";

function track(svg: SVGSVGElement) {
  for (let i = 0; i < 240; i++) {
    const second = i % 4 === 0, five = i % 20 === 0;
    el(svg, "line", {
      x1: 0, x2: 0, y1: -277, y2: five ? -254 : second ? -265 : -271,
      stroke: INK, "stroke-width": five ? 2.6 : second ? 1.3 : 0.6, transform: `rotate(${i * 1.5})`,
    });
  }
  // The one moving thing on the page: a blue marker keeping real seconds.
  const hand = el(svg, "path", { d: "M0 -242 L-5.5 -279 L5.5 -279 Z", fill: BLUE, stroke: "#e6e9e9", "stroke-width": 1.2 });
  const stop = calm()
    ? undefined
    : loop(svg, () => {
        const d = new Date();
        hand.setAttribute("transform", `rotate(${((d.getSeconds() + d.getMilliseconds() / 1000) * 6).toFixed(2)})`);
      });
  return () => {
    stop?.();
    svg.replaceChildren();
  };
}

export default function Watch({ photo, name, initials }: { photo: string | null; name: string; initials: string }) {
  const ref = useFigure<SVGSVGElement>(track);
  return (
    <div className="watch">
      <i className="edge" /><i className="bev" /><i className="face" /><i className="bev2" />
      <div className="chapter" />
      <svg ref={ref} className="track" viewBox="-300 -300 600 600" aria-hidden="true" />
      <i className="rim" />
      <div className="well">
        {photo ? (
          <Image src={photo} alt={name} fill priority sizes="(max-width: 860px) 70vw, 34vw" />
        ) : (
          <span className="mono" aria-hidden="true">{initials}</span>
        )}
      </div>
    </div>
  );
}
