import type { Metadata } from "next";
import Rows from "@/components/Rows";
import { researchLine } from "@/content/work";

export const metadata: Metadata = { title: "Research", description: `${researchLine()}.` };

export default function Research() {
  return (
    <main className="over">
      <h1>Research</h1>
      <Rows section="research" />
    </main>
  );
}
