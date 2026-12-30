import type { Metadata } from "next";
import { about } from "@/content/site";

export const metadata: Metadata = { title: "About", description: "Fighting, poker, chess and books." };

export default function About() {
  return (
    <main className="page ab">
      <h1>{about.opening}</h1>
      {about.sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <div>
            {s.text.map((t) => <p key={t}>{t}</p>)}
            {s.books && <p className="shelf">{s.books.map((b, i) => <span key={b}>{i > 0 && ", "}<i>{b}</i></span>)}</p>}
          </div>
        </section>
      ))}
    </main>
  );
}
