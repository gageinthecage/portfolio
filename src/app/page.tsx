import Link from "next/link";
import Watch from "@/components/Watch";
import { site } from "@/content/site";
import { researchLine } from "@/content/work";

export default function Home() {
  const { links } = site;
  const row = ([k, v]: [string, string]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>;
  return (
    <main className="front">
      <div className="intro">
        <h1>{site.name}</h1>
        <p className="syn">{site.synopsis}</p>
      </div>
      <Watch photo={site.portrait} name={site.name} initials={site.initials} />
      <div className="sheet">
        <dl>
          {site.facts.map(row)}
          <div><dt>Research</dt><dd><Link href="/research">{researchLine()}</Link></dd></div>
          {site.factsAfterResearch.map(row)}
        </dl>
        <p className="reach">
          <a className="btn" href={links.resume}>Read my résumé</a>
          <a href={links.email}>Email</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
        </p>
      </div>
    </main>
  );
}
