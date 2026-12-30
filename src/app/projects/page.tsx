import type { Metadata } from "next";
import Rows from "@/components/Rows";
import { smaller } from "@/content/work";

export const metadata: Metadata = { title: "Projects", description: "Software and hardware Gage Boyd has built." };

export default function Projects() {
  return (
    <main className="over">
      <h1>Projects</h1>
      <Rows section="projects" />
      <p className="more"><b>Smaller things:</b>{smaller.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}</p>
    </main>
  );
}
