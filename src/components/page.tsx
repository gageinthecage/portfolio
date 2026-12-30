import Link from "next/link";
import type { ReactNode } from "react";
import held from "@/content/held/rows";
import { findWork, pagesFor, pathTo, type Work } from "@/content/work";

// The pieces every project and research page is built from.

export function Lede({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="lede">
      <h1>{title}</h1>
      <p>{children}</p>
    </header>
  );
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}

export function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="part">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** A problem or theorem, stated exactly. */
export function Statement({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="stmt">
      <h3>{label}</h3>
      {children}
    </div>
  );
}

export function Table({ head, rows, caption, numeric = true }: {
  head: ReactNode[]; rows: ReactNode[][]; caption?: ReactNode; numeric?: boolean;
}) {
  return (
    <figure className="tbl">
      <div className="scroll" tabIndex={0} role="region" aria-label="Table">
        <table className={numeric ? "num" : undefined}>
          <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => (j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A note to Gage on a public page. The notes are in /held, so visitors never get them.
    With a title it stands in for a section that isn't written yet. */
export function Note({ id, title }: { id: string; title?: string }) {
  const text = held.notes[id];
  if (!text) return null;
  const note = <p className="todo"><b>Gage:</b> {text}</p>;
  return title ? <Part title={title}>{note}</Part> : note;
}

export function End({ slug }: { slug: string }) {
  const me = findWork(slug) as Work;
  const all = pagesFor(me.section);
  const next = all[(all.findIndex((w) => w.slug === slug) + 1) % all.length];
  return (
    <div className="end">
      <Link href={`/${me.section}`}>{me.section === "projects" ? "All projects" : "All research"}</Link>
      {next && next.slug !== slug && <Link href={pathTo(next)}>Next: {next.name}</Link>}
    </div>
  );
}
