import type { StaticImageData } from "next/image";
import held from "@/content/held/rows";

// One entry per row on the Projects and Research pages, in order.
export type Work = {
  slug: string;
  section: "projects" | "research";
  name: string;
  kind: string;
  what: string;
  result: string;
  /** "live" opens a full page. "summary" is the row only, with nothing to click. */
  status: "live" | "summary";
  /** The row's picture. Without one it uses /thumbs/<slug>.png. */
  thumb?: StaticImageData;
  waitingOn?: string;
};

const ready: Work[] = [
  {
    slug: "civilflow",
    section: "projects",
    name: "CivilFLOW",
    kind: "Software",
    what: "Drafts construction paperwork from a contractor’s own clauses, and cites the ones it used.",
    result: "Right source ranked first in all 14 test cases",
    status: "live",
  },
  {
    slug: "powerlines",
    section: "projects",
    name: "PowerLines",
    kind: "Software",
    what: "Forecasts New York’s electricity demand for the next 24 hours, with a range built to hold 90% of the time.",
    result: "In progress, final test still to run",
    status: "summary",
  },
  {
    slug: "radar",
    section: "projects",
    name: "Ultrasonic radar",
    kind: "Hardware",
    what: "Sweeps 150 degrees and draws what it hears.",
    result: "Rewrite cut the program size 15% and ended the phantom readings",
    status: "live",
  },
  {
    slug: "lattices",
    section: "research",
    name: "Lattices that block vibration",
    kind: "UQLID Lab",
    what: "Teaching models which wall shapes stop which vibrations.",
    result: "Nine kinds of model compared, error cut 11.8%",
    status: "summary",
  },
];

export const work: Work[] = [...ready.map((w) => ({ ...w, ...held.changes[w.slug] })), ...held.more];

export const smaller: { label: string; href: string }[] = [
  { label: "Monte Carlo options pricer", href: "https://github.com/gageinthecage/Monte-Carlo-Options-Pricer" },
  { label: "Math Lab, 372 Putnam problems", href: "https://math-lab-psi.vercel.app/" },
  { label: "Retirement simulator", href: "https://retirement-sim-frontend.vercel.app/" },
];

export const rowsFor = (section: Work["section"]) => work.filter((w) => w.section === section);

export const hasPage = (w: Work) => w.status === "live";

export const pagesFor = (section: Work["section"]) => rowsFor(section).filter(hasPage);

export const findWork = (slug: string) => work.find((w) => w.slug === slug);

export const pathTo = (w: Work) => `/${w.section}/${w.slug}`;

// The Research row on the home page.
export const researchLine = () => held.researchLine ?? "Materials that block vibration";
