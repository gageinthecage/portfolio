import type { Metadata } from "next";
import Link from "next/link";
import { CupScale } from "@/components/figures/still";
import { cup, experience, tools } from "@/content/site";
import { findWork, hasPage, pathTo } from "@/content/work";

export const metadata: Metadata = {
  title: "Experience",
  description: "Machine learning research, project engineering on a $16M public job, and a probability contest.",
};

export default function Experience() {
  return (
    <main className="page">
      <h1>Experience</h1>
      {experience.map((j) => {
        const w = j.link && findWork(j.link.slug);
        return (
          <section className="job" key={j.title}>
            <p className="when">{j.when}</p>
            <div>
              <h2>{j.title}</h2>
              <p className="at">{j.place}</p>
              <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {w && <p><Link className="go" href={hasPage(w) ? pathTo(w) : `/${w.section}`}>{j.link!.label}</Link></p>}
            </div>
          </section>
        );
      })}
      <section className="job">
        <p className="when">{cup.when}</p>
        <div>
          <h2>{cup.title}</h2>
          <p className="at">{cup.place}</p>
          <p className="gap">{cup.text}</p>
          <CupScale rank={cup.rank} field={cup.field} />
        </div>
      </section>
      <section className="job">
        <h2 className="when">Tools</h2>
        <dl className="tools">{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
    </main>
  );
}
