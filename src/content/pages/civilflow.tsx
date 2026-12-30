import { End, Facts, Lede, Note, Part, Table } from "@/components/page";
import { CivilDraft } from "@/components/figures/still";

export default function CivilFlow() {
  return (
    <main className="deep">
      <Lede title="CivilFLOW">
        It drafts purchase orders, subcontracts and RFIs from a contractor’s own clauses and specs, says which document
        each clause came from, and flags whatever it had to assume.
      </Lede>
      <Facts items={[
        ["Kind", "Software, with a live demo"],
        ["Built with", "Next.js, TypeScript, Claude API"],
        ["Tested on", "14 cases, right document ranked first in all of them"],
      ]} />
      <CivilDraft />

      <Part title="The problem">
        <p>
          As a project engineer intern I drafted purchase orders, subcontracts and RFIs for a $16M public job. Most of that
          work is finding the right language and copying it over. The mistakes are quiet ones, like last year’s insurance
          limit, or a clause that never made it into the subcontract. Nobody notices until there’s a claim.
        </p>
        <p>
          A language model can make that worse. One that invents a spec number that sounds right is more dangerous than a blank
          page. So CivilFLOW has one rule: the model may only state what the company’s own documents support, it has to cite
          what it used, and it has to flag the rest for a person.
        </p>
      </Part>

      <Part title="How it works">
        <ol className="steps">
          <li><b>Screen the input.</b> Form fields are cut to a safe length and scanned for text that tries to give the model orders.</li>
          <li><b>Search twice.</b> Every passage in the library is ranked by exact words, and again by overall similarity. The two rankings are merged.</li>
          <li><b>Label the sources.</b> The best passages go to the model marked S1, S2 and so on.</li>
          <li><b>Draft.</b> Claude has to answer in a fixed format, where the list of things to review is a required field. With no API key, or if the call fails, a rule-based writer builds the draft from the same passages.</li>
          <li><b>Audit.</b> Every citation is checked against the passages that were really retrieved. Any that don’t match are removed and reported.</li>
        </ol>
      </Part>

      <Part title="The decision that mattered">
        <p>
          Construction questions are full of exact codes. “03 30 00” is a spec section, and a search that only goes by general
          similarity treats it as noise. A search that only matches words misses everything phrased differently. I wanted both,
          and the trouble is that their scores can’t be added. One gave 13.4 where the other gave 0.10, for the same passage.
        </p>
        <p>
          So the scores are thrown away and only the places are kept. Each passage gets 1 / (60 + its place) from each search, and
          the two are added. Here is a real search for “footing rebar cast-in-place concrete 03 30 00”:
        </p>
        <Table
          head={["Passage", "Exact words", "Similarity", "Merged"]}
          rows={[
            ["Concrete cost codes, first part", "3rd", "2nd", "1st"],
            ["Spec 03 30 00, cast-in-place concrete", "2nd", "4th", "2nd"],
            ["Concrete cost codes, second part", "1st", "9th", "3rd"],
          ]}
          caption="The passage with the most matching words drops to third, because the other search doesn’t back it up."
        />
      </Part>

      <Part title="The result">
        <p>
          I test it on 14 written cases, each a realistic question with a known right document. The right one came first in all
          14, and every draft passed its format check. The whole set runs in seconds and costs nothing, so a change that quietly
          breaks the search shows up as a number.
        </p>
        <p>
          It’s a small test, and I’d treat it as a floor. The library is 40 documents for a made-up contractor.
        </p>
      </Part>

      <Note id="civilflow-wrong" title="What went wrong" />

      <Part title="What’s next">
        <p>
          The similarity search is the weak half. Today it compares hashed word counts, which is free and gives the same answer
          every time, but it can’t tell that “footing rebar” and “concrete reinforcement” mean the same thing. It sits behind
          a small interface so a trained model can replace it without touching anything else. After that, export to Word.
        </p>
        <Note id="civilflow-next" />
        <p className="links">
          <a className="btn" href="https://civil-flow.vercel.app/">Open the demo</a>
          <a href="https://github.com/gageinthecage/CivilFLOW">Read the code</a>
        </p>
      </Part>
      <End slug="civilflow" />
    </main>
  );
}
