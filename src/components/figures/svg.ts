import { useEffect, useRef } from "react";

const NS = "http://www.w3.org/2000/svg";

type Attrs = Record<string, string | number | undefined>;

export function el<K extends keyof SVGElementTagNameMap>(
  parent: Element,
  tag: K,
  attrs: Attrs = {},
  text?: string | number,
): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag) as SVGElementTagNameMap[K];
  for (const k in attrs) if (attrs[k] !== undefined) e.setAttribute(k, String(attrs[k]));
  if (text != null) e.textContent = String(text);
  parent.append(e);
  return e;
}

export const INK = "#15181a", BLUE = "#1c3f94";
export const LUME = "#eef1f1", LUME2 = "#aab4b9", LIT = "#86a9f2", SLATE = "#20262a";

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

type Cleanup = void | (() => void);

/** Runs `draw` on the element. Give a `breakpoint` to redraw when the element's width crosses it. */
export function useFigure<T extends Element>(draw: (el: T, narrow: boolean) => Cleanup, breakpoint = 0) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let narrow: boolean | null = null;
    let clean: Cleanup;
    const run = () => {
      const now = node.getBoundingClientRect().width < breakpoint;
      if (now === narrow) return;
      narrow = now;
      clean?.();
      clean = draw(node, now);
    };
    run();
    const watcher = breakpoint ? new ResizeObserver(run) : null;
    watcher?.observe(node);
    return () => {
      watcher?.disconnect();
      clean?.();
    };
  }, [draw, breakpoint]);
  return ref;
}

/** Calls `frame` on every animation frame, but only while the element is on screen. */
export function loop(node: Element, frame: (t: number) => void) {
  let id = 0;
  const tick = (t: number) => {
    frame(t);
    id = requestAnimationFrame(tick);
  };
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(id);
    if (e.isIntersecting) id = requestAnimationFrame(tick);
  });
  seen.observe(node);
  return () => {
    seen.disconnect();
    cancelAnimationFrame(id);
  };
}
